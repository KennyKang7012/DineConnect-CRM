import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '@/lib/api';
import type { CustomerDetail as CustomerDetailType } from '@/types';
import { User, Calendar, DollarSign, ArrowLeft, Star, FileText, MapPin, Mail, Phone, Activity, Sparkles } from 'lucide-react';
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

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-12 h-12 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
    );

    if (!data) return (
        <div className="text-center py-20 bg-white rounded-[2rem] border border-slate-200/60 shadow-sm">
            <div className="text-slate-400 mb-4 inline-flex p-4 bg-slate-50 rounded-full">
                <User className="w-12 h-12" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">查無此顧客資料</h3>
            <button onClick={() => navigate('/customers')} className="mt-6 text-indigo-600 font-bold hover:underline">返回列表</button>
        </div>
    );

    const { customer, stats, transactions } = data;
    const isAllergic = customer.notes?.includes('過敏') || customer.notes?.includes('不吃') || customer.notes?.includes('忌口');

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Navigation & Actions */}
            <div className="flex items-center justify-between">
                <button
                    onClick={() => navigate(-1)}
                    className="group flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold text-sm transition-all"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    返回顧客管理
                </button>
                <div className="flex gap-3">
                    <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-50 transition-all shadow-sm">
                        編輯資料
                    </button>
                    <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100">
                        新增派單
                    </button>
                </div>
            </div>

            {/* Main Profile Header Section */}
            <div className="relative bg-white rounded-[2.5rem] shadow-sm border border-slate-200/50 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-blue-500/10"></div>

                <div className="relative pt-16 px-10 pb-10 flex flex-col md:flex-row gap-10 items-start md:items-center">
                    <div className={clsx(
                        "w-36 h-36 rounded-[2.5rem] flex items-center justify-center text-4xl font-bold shadow-2xl relative",
                        customer.tier === '鑽石' ? "bg-purple-100 text-purple-600 shadow-purple-500/10" :
                            customer.tier === '黃金' ? "bg-yellow-100 text-yellow-600 shadow-yellow-500/10" :
                                "bg-indigo-50 text-indigo-600 shadow-indigo-500/10"
                    )}>
                        {customer.name[0]}
                        <div className="absolute -bottom-2 -right-2 p-3 bg-white rounded-2xl shadow-lg border border-slate-100">
                            <Activity className="w-5 h-5 text-emerald-500" />
                        </div>
                    </div>

                    <div className="flex-1 space-y-6">
                        <div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-3">
                                <h1 className="text-4xl font-display font-bold text-slate-900 tracking-tight">{customer.name}</h1>
                                <span className={clsx(
                                    "inline-flex w-fit px-4 py-1.5 rounded-2xl text-xs font-bold ring-4 tabular-nums",
                                    customer.tier === '鑽石' ? "bg-purple-50 text-purple-700 ring-purple-500/5" :
                                        customer.tier === '黃金' ? "bg-yellow-50 text-yellow-700 ring-yellow-500/5" :
                                            "bg-slate-50 text-slate-600 ring-slate-500/5"
                                )}>
                                    {customer.tier || '一般會員'}
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-x-6 gap-y-2 text-slate-400 font-medium text-sm">
                                <span className="flex items-center gap-2 underline decoration-slate-200 underline-offset-4 decoration-2"><Mail className="w-4 h-4 text-slate-300" /> {customer.email || '未填寫'}</span>
                                <span className="flex items-center gap-2"><Phone className="w-4 h-4 text-slate-300" /> {customer.gender} 性別</span>
                                <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-300" /> 來源: {customer.source}</span>
                                <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-slate-300" /> 註冊: {new Date(customer.created_at).toLocaleDateString()}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {customer.notes && (
                                <div className={clsx(
                                    "p-5 rounded-3xl border transition-all",
                                    isAllergic ? "bg-rose-50 border-rose-100/60 text-rose-900 shadow-sm shadow-rose-100/20" : "bg-slate-50 border-slate-100 text-slate-700"
                                )}>
                                    <h3 className="font-bold mb-2 flex items-center gap-2 text-sm uppercase tracking-wider opacity-80">
                                        <FileText className="w-4 h-4" /> 特殊健康備註
                                    </h3>
                                    <p className="text-sm leading-relaxed">{customer.notes}</p>
                                </div>
                            )}

                            {customer.preferences && (
                                <div className="bg-indigo-50/50 border border-indigo-100/60 p-5 rounded-3xl text-indigo-900">
                                    <h3 className="font-bold mb-2 flex items-center gap-2 text-sm uppercase tracking-wider text-indigo-600/60">
                                        <Star className="w-4 h-4" /> 消費口味偏好
                                    </h3>
                                    <p className="text-sm leading-relaxed font-medium capitalize">{customer.preferences}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 tracking-tight">
                {[
                    { label: '累積支出', value: `$${stats.total_spent.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-600 bg-emerald-50 shadow-emerald-200/20' },
                    { label: '平均客單', value: `$${stats.avg_spent.toLocaleString()}`, icon: Sparkles, color: 'text-purple-600 bg-purple-50 shadow-purple-200/20' },
                    { label: '總到訪次數', value: `${stats.visit_count} 次`, icon: User, color: 'text-indigo-600 bg-indigo-50 shadow-indigo-200/20' },
                    { label: '最近到訪日', value: stats.last_visit || '無紀錄', icon: Calendar, color: 'text-slate-600 bg-slate-50 shadow-slate-200/20' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-200/50 shadow-sm transition-transform hover:-translate-y-1">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-slate-400 font-bold text-xs uppercase tracking-widest leading-none">{stat.label}</span>
                            <div className={clsx("p-2.5 rounded-2xl shadow-sm", stat.color)}>
                                <stat.icon className="w-4 h-4" />
                            </div>
                        </div>
                        <div className="text-2xl font-display font-bold text-slate-800 tabular-nums leading-none">{stat.value}</div>
                    </div>
                ))}
            </div>

            {/* Detailed Transactions List */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200/60 shadow-sm overflow-hidden transform-gpu">
                <div className="px-10 py-8 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                    <h3 className="text-xl font-display font-bold text-slate-800 flex items-center gap-3">
                        歷史消費明細
                        <span className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full ring-4 ring-indigo-500/5">{transactions.length} 筆</span>
                    </h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white text-[11px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                                <th className="px-10 py-5">到訪日期</th>
                                <th className="px-10 py-5">消費餐點</th>
                                <th className="px-10 py-5">實付金額</th>
                                <th className="px-10 py-5">同行人數</th>
                                <th className="px-10 py-5 text-right">滿意度</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {transactions.map((t) => (
                                <tr key={t.id} className="group hover:bg-slate-50/50 transition-colors">
                                    <td className="px-10 py-6 text-slate-500 font-medium tabular-nums">{t.visit_date}</td>
                                    <td className="px-10 py-6 font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                                        {t.items}
                                    </td>
                                    <td className="px-10 py-6 text-slate-900 font-display font-bold tabular-nums">
                                        ${t.amount.toLocaleString()}
                                    </td>
                                    <td className="px-10 py-6">
                                        <div className="flex items-center gap-1.5 font-bold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl w-fit text-xs border border-slate-100">
                                            {t.people_count}
                                        </div>
                                    </td>
                                    <td className="px-10 py-6 text-right">
                                        <div className="flex justify-end gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className={clsx(
                                                        "w-4 h-4 transition-colors",
                                                        i < t.rating ? "text-yellow-400 fill-current" : "text-slate-100"
                                                    )}
                                                />
                                            ))}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
