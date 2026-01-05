import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Customer } from '@/types';
import { Search, AlertTriangle, Eye, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

export const CustomerList: React.FC = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchCustomers();
    }, [searchTerm]);

    const fetchCustomers = async () => {
        try {
            const params = searchTerm ? { name: searchTerm } : {};
            const res = await api.get<Customer[]>('/customers', { params });
            setCustomers(res.data);
        } catch (err) {
            console.error('Failed to fetch customers', err);
        } finally {
            setLoading(false);
        }
    };

    const isAllergic = (notes?: string) => {
        if (!notes) return false;
        const keywords = ['過敏', '不吃', '蠶豆症', '素'];
        return keywords.some(k => notes.includes(k));
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">顧客列表</h2>
                    <p className="text-gray-500 text-sm mt-1">目前共 {customers.length} 位會員</p>
                </div>
                <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder="搜尋姓名..."
                        className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {loading ? (
                <div className="text-center py-12 text-gray-500">載入中...</div>
            ) : (
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-600 text-sm font-medium">
                            <tr>
                                <th className="px-6 py-4">顧客姓名</th>
                                <th className="px-6 py-4">等級</th>
                                <th className="px-6 py-4">性別</th>
                                <th className="px-6 py-4">來源</th>
                                <th className="px-6 py-4">特殊備註</th>
                                <th className="px-6 py-4 text-right">操作</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {customers.map((customer) => {
                                const hasAlert = isAllergic(customer.notes);

                                return (
                                    <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-3">
                                            <div className={clsx(
                                                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
                                                customer.tier === '鑽石' ? "bg-purple-100 text-purple-700" :
                                                    customer.tier === '黃金' ? "bg-yellow-100 text-yellow-700" :
                                                        "bg-gray-100 text-gray-600"
                                            )}>
                                                {customer.name[0]}
                                            </div>
                                            {customer.name}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={clsx(
                                                "px-2 py-1 rounded-full text-xs font-medium",
                                                customer.tier === '鑽石' ? "bg-purple-50 text-purple-700 border border-purple-200" :
                                                    customer.tier === '黃金' ? "bg-yellow-50 text-yellow-700 border border-yellow-200" :
                                                        "bg-gray-50 text-gray-600 border border-gray-200"
                                            )}>
                                                {customer.tier || '一般'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">{customer.gender}</td>
                                        <td className="px-6 py-4 text-gray-600">{customer.source}</td>
                                        <td className="px-6 py-4">
                                            {hasAlert ? (
                                                <div className="flex items-center gap-2 text-red-600 font-medium text-sm bg-red-50 px-3 py-1 rounded-lg w-fit">
                                                    <AlertTriangle className="w-4 h-4" />
                                                    {customer.notes}
                                                </div>
                                            ) : (
                                                <span className="text-gray-400 text-sm">{customer.notes || '-'}</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Link
                                                to={`/customers/${customer.id}`}
                                                className="text-indigo-600 hover:text-indigo-800 font-medium inline-flex items-center gap-1 text-sm bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors"
                                            >
                                                <Eye className="w-4 h-4" /> 查看
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })}

                            {customers.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                                        <User className="w-12 h-12 mx-auto mb-3 opacity-20" />
                                        查無資料
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};
