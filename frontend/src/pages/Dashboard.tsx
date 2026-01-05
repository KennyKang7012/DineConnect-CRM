import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import type { Customer } from '@/types';
import { Users, TrendingUp, AlertCircle, ArrowRight, UserCheck, Zap, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';


export const Dashboard: React.FC = () => {
    const [stats, setStats] = useState({
        totalCustomers: 0,
        activeCustomers: 0,
        sleepers: [] as any[]
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const [custRes, sleepRes] = await Promise.all([
                    api.get<Customer[]>('/customers?limit=1000'),
                    api.get('/analysis/sleepers?days=30')
                ]);

                setStats({
                    totalCustomers: custRes.data.length,
                    activeCustomers: Math.floor(custRes.data.length * 0.8), // Mock active ratio
                    sleepers: sleepRes.data
                });
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin"></div>
                <p className="text-slate-400 font-medium">數據加載中...</p>
            </div>
        </div>
    );

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="relative overflow-hidden bg-indigo-600 rounded-[2rem] p-8 text-white shadow-xl shadow-indigo-200">
                    <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                                <Users className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-indigo-100 font-medium tracking-wide">總會員人數</span>
                        </div>
                        <div className="flex items-end gap-3 mb-2">
                            <div className="text-5xl font-display font-bold tabular-nums tracking-tight">{stats.totalCustomers}</div>
                            <div className="text-indigo-200 text-sm mb-1.5 flex items-center gap-1 font-medium">
                                <TrendingUp className="w-4 h-4" /> +12%
                            </div>
                        </div>
                        <p className="text-indigo-200/80 text-sm">較上月新增了 45 位新顧客</p>
                    </div>
                </div>

                <div className="bg-white rounded-[2rem] p-8 border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-emerald-50 rounded-2xl">
                            <UserCheck className="w-6 h-6 text-emerald-600" />
                        </div>
                        <span className="text-slate-500 font-medium tracking-wide">活躍顧客</span>
                    </div>
                    <div className="flex items-end gap-3 mb-2 text-slate-900">
                        <div className="text-5xl font-display font-bold tabular-nums tracking-tight">{stats.activeCustomers}</div>
                        <div className="text-emerald-500 text-sm mb-1.5 flex items-center gap-1 font-medium">
                            <Zap className="w-4 h-4 fill-current" /> 穩定提升
                        </div>
                    </div>
                    <p className="text-slate-400 text-sm">活躍度保持在 80% 以上的高水準</p>
                </div>

                <div className="bg-white rounded-[2rem] p-8 border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-rose-50 rounded-2xl">
                            <AlertCircle className="w-6 h-6 text-rose-600" />
                        </div>
                        <span className="text-slate-500 font-medium tracking-wide">沈睡顧客 (30天未訪)</span>
                    </div>
                    <div className="flex items-end gap-3 mb-2 text-slate-900">
                        <div className="text-5xl font-display font-bold tabular-nums tracking-tight text-rose-600">{stats.sleepers.length}</div>
                        <div className="text-slate-400 text-sm mb-1.5 flex items-center gap-1 font-medium">
                            <Minus className="w-4 h-4" /> 需關注
                        </div>
                    </div>
                    <Link to="/customers" className="inline-flex items-center gap-1.5 text-rose-600 font-bold text-sm hover:gap-2 transition-all mt-2 group">
                        前往喚醒行銷 <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                </div>
            </div>

            {/* Sleeper Focus Section */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200/60 shadow-sm p-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                        <h2 className="text-2xl font-display font-bold text-slate-800">沈睡顧客預警</h2>
                        <p className="text-slate-400 mt-1 capitalize tracking-wide text-sm">分析最近超過 30 天未回訪的顧客名單</p>
                    </div>
                    <Link
                        to="/customers"
                        className="flex items-center gap-2 px-6 py-3 bg-slate-50 text-slate-600 rounded-2xl font-bold text-sm hover:bg-indigo-50 hover:text-indigo-600 transition-all border border-slate-100"
                    >
                        查看所有需關注名單 <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stats.sleepers.slice(0, 6).map((item: any) => (
                        <Link
                            key={item.customer.id}
                            to={`/customers/${item.customer.id}`}
                            className="group relative bg-white border border-slate-100 rounded-3xl p-6 hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-100 transition-all duration-300"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center font-bold text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                                        {item.customer.name[0]}
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg text-slate-800 group-hover:text-indigo-600 transition-colors">
                                            {item.customer.name}
                                        </div>
                                        <div className="text-xs text-slate-400 font-medium">上次消費: {item.customer.tier}</div>
                                    </div>
                                </div>
                                <div className="text-xs font-bold bg-rose-50 text-rose-600 px-3 py-1.5 rounded-xl border border-rose-100/50">
                                    {item.days_since_last_visit} 天前
                                </div>
                            </div>
                            <div className="bg-slate-50 group-hover:bg-indigo-50/50 rounded-2xl p-4 transition-colors">
                                <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed italic">
                                    " {item.customer.preferences || '目前無特定的餐飲偏好紀錄...'} "
                                </p>
                            </div>
                        </Link>
                    ))}

                    {stats.sleepers.length === 0 && (
                        <div className="col-span-full py-20 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
                            <p className="text-slate-400 font-medium">目前太棒了！沒有沈睡超過 30 天的顧客。</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
