import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '@/lib/api';
import { CustomerDetail as CustomerDetailType } from '@/types';
import { User, Calendar, DollarSign, ArrowLeft, Star, FileText } from 'lucide-react';
import clsx from 'clsx';

export const CustomerDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [data, setData] = useState<CustomerDetailType | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCustomerDetail();
    }, [id]);

    const fetchCustomerDetail = async () => {
        try {
            const res = await api.get<CustomerDetailType>(`/customers/${id}`);
            setData(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center py-12">載入中...</div>;
    if (!data) return <div className="text-center py-12">查無此顧客</div>;

    const { customer, stats, transactions } = data;
    const isAllergic = customer.notes?.includes('過敏') || customer.notes?.includes('不吃');

    return (
        <div className="space-y-8">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-gray-500 hover:text-gray-800 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" /> 返回列表
            </button>

            {/* Header Profile */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-start">
                <div className={clsx(
                    "w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold shadow-inner",
                    customer.tier === '鑽石' ? "bg-purple-100 text-purple-600" :
                        customer.tier === '黃金' ? "bg-yellow-100 text-yellow-600" :
                            "bg-gray-100 text-gray-500"
                )}>
                    {customer.name[0]}
                </div>

                <div className="flex-1 space-y-4 w-full">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                                {customer.name}
                                <span className={clsx(
                                    "text-sm px-3 py-1 rounded-full border",
                                    customer.tier === '鑽石' ? "bg-purple-50 text-purple-700 border-purple-200" :
                                        customer.tier === '黃金' ? "bg-yellow-50 text-yellow-700 border-yellow-200" :
                                            "bg-gray-50 text-gray-600 border-gray-200"
                                )}>
                                    {customer.tier || '一般會員'}
                                </span>
                            </h1>
                            <div className="text-gray-500 mt-2 flex gap-4 text-sm">
                                <span className="flex items-center gap-1"><User className="w-4 h-4" /> {customer.gender}</span>
                                <span>來源: {customer.source}</span>
                                <span>Email: {customer.email}</span>
                            </div>
                        </div>
                    </div>

                    {customer.notes && (
                        <div className={clsx(
                            "p-4 rounded-xl border",
                            isAllergic ? "bg-red-50 border-red-100 text-red-800" : "bg-gray-50 border-gray-100 text-gray-700"
                        )}>
                            <h3 className="font-semibold mb-1 flex items-center gap-2">
                                <FileText className="w-4 h-4" /> 特殊備註 / 健康資訊
                            </h3>
                            <p>{customer.notes}</p>
                        </div>
                    )}

                    {customer.preferences && (
                        <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl text-blue-900">
                            <span className="font-semibold mr-2">口味偏好:</span>
                            {customer.preferences}
                        </div>
                    )}
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: '累積消費', value: `$${stats.total_spent.toLocaleString()}`, icon: DollarSign, color: 'text-green-600 bg-green-50' },
                    { label: '平均客單', value: `$${stats.avg_spent.toLocaleString()}`, icon: DollarSign, color: 'text-blue-600 bg-blue-50' },
                    { label: '到訪次數', value: `${stats.visit_count} 次`, icon: User, color: 'text-orange-600 bg-orange-50' },
                    { label: '最近到訪', value: stats.last_visit || '無紀錄', icon: Calendar, color: 'text-gray-600 bg-gray-50' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-500 text-sm">{stat.label}</span>
                            <div className={clsx("p-2 rounded-lg", stat.color)}>
                                <stat.icon className="w-4 h-4" />
                            </div>
                        </div>
                        <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                    </div>
                ))}
            </div>

            {/* Transactions History */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                    <h3 className="font-semibold text-gray-800">歷史消費紀錄</h3>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-white text-gray-500 text-sm font-medium border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-3">日期</th>
                            <th className="px-6 py-3">餐點內容</th>
                            <th className="px-6 py-3">金額</th>
                            <th className="px-6 py-3">人數</th>
                            <th className="px-6 py-3">滿意度</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {transactions.map((t) => (
                            <tr key={t.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 text-gray-600">{t.visit_date}</td>
                                <td className="px-6 py-4 font-medium text-gray-900">{t.items}</td>
                                <td className="px-6 py-4 text-gray-600">${t.amount.toLocaleString()}</td>
                                <td className="px-6 py-4 text-gray-600">{t.people_count}</td>
                                <td className="px-6 py-4">
                                    <div className="flex text-yellow-400">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className={clsx("w-4 h-4", i < t.rating ? "fill-current" : "text-gray-200")} />
                                        ))}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
