import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import type { Customer } from '../types';
import { Search, AlertTriangle, Eye, User, Sparkles, Filter, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

export const CustomerList: React.FC = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchCustomers();
        }, 300);
        return () => clearTimeout(timer);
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
        const keywords = ['過敏', '不吃', '蠶豆症', '素', '忌口'];
        return keywords.some(k => notes.includes(k));
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h2 className="text-3xl font-display font-bold text-slate-800">顧客管理</h2>
                    <p className="text-slate-400 text-sm mt-1.5 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-indigo-500" />
                        系統中共有 {customers.length} 位登記會員
                    </p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-80">
                        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="搜尋顧客姓名..."
                            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200/60 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm placeholder:text-slate-400 shadow-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="p-3 bg-white border border-slate-200/60 rounded-2xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all shadow-sm">
                        <Filter className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Content Section */}
            {loading ? (
                <div className="flex items-center justify-center min-h-[400px]">
                    <div className="w-10 h-10 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                </div>
            ) : (
                <div className="bg-white rounded-[2rem] border border-slate-200/60 shadow-sm overflow-hidden transform-gpu">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/50">
                                    <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">基本資訊</th>
                                    <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">會員等級</th>
                                    <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">來源 / 性別</th>
                                    <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">健康與偏備註</th>
                                    <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 text-right">管理</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {customers.map((customer) => {
                                    const hasAlert = isAllergic(customer.notes);

                                    return (
                                        <tr key={customer.id} className="group hover:bg-indigo-50/30 transition-all duration-200">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className={clsx(
                                                        "w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg shadow-inner",
                                                        customer.tier === '鑽石' ? "bg-purple-100 text-purple-600" :
                                                            customer.tier === '黃金' ? "bg-yellow-100 text-yellow-600" :
                                                                "bg-blue-50 text-blue-600"
                                                    )}>
                                                        {customer.name[0]}
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{customer.name}</div>
                                                        <div className="text-xs text-slate-400 font-medium">ID: #{customer.id.toString().padStart(4, '0')}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className={clsx(
                                                    "inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold border tabular-nums",
                                                    customer.tier === '鑽石' ? "bg-purple-50 text-purple-700 border-purple-100 ring-4 ring-purple-500/5" :
                                                        customer.tier === '黃金' ? "bg-yellow-50 text-yellow-700 border-yellow-100 ring-4 ring-yellow-500/5" :
                                                            "bg-slate-50 text-slate-600 border-slate-100"
                                                )}>
                                                    {customer.tier || '一般會員'}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="space-y-1">
                                                    <div className="text-sm font-medium text-slate-700 font-display">{customer.source}</div>
                                                    <div className="text-[11px] text-slate-400 font-bold uppercase">{customer.gender} 性</div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                {hasAlert ? (
                                                    <div className="flex items-center gap-2 text-rose-600 font-bold text-xs bg-rose-50 px-4 py-2 rounded-xl border border-rose-100 w-fit">
                                                        <AlertTriangle className="w-4 h-4" />
                                                        {customer.notes}
                                                    </div>
                                                ) : (
                                                    <span className="text-slate-400 text-sm italic">{customer.notes || '— 無備註 —'}</span>
                                                )}
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <Link
                                                    to={`/customers/${customer.id}`}
                                                    className="inline-flex items-center gap-1 text-sm font-bold text-slate-400 bg-slate-50 px-5 py-2.5 rounded-xl hover:bg-indigo-600 hover:text-white transition-all group/btn shadow-sm hover:shadow-indigo-200"
                                                >
                                                    <Eye className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                                                    詳情
                                                    <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
                                                </Link>
                                            </td>
                                        </tr>
                                    );
                                })}

                                {customers.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-8 py-32 text-center text-slate-300">
                                            <div className="flex flex-col items-center gap-4">
                                                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-200">
                                                    <User className="w-10 h-10" />
                                                </div>
                                                <p className="font-medium text-lg">查無相關顧客資料</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};
