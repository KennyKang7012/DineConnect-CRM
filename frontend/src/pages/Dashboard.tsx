import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Customer } from '@/types';
import { Users, TrendingUp, AlertCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
    const [stats, setStats] = useState({
        totalCustomers: 0,
        newThisMonth: 0,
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
                    newThisMonth: 0, // Mock for now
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

    if (loading) return <div className="p-8 text-center text-gray-500">載入數據中...</div>;

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                            <Users className="w-6 h-6" />
                        </div>
                        <span className="text-indigo-100 font-medium">總會員數</span>
                    </div>
                    <div className="text-4xl font-bold">{stats.totalCustomers}</div>
                    <div className="mt-4 text-indigo-200 text-sm flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" /> 持續成長中
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-orange-100 rounded-xl">
                            <AlertCircle className="w-6 h-6 text-orange-600" />
                        </div>
                        <span className="text-gray-500 font-medium">沈睡顧客 (30天未訪)</span>
                    </div>
                    <div className="text-4xl font-bold text-gray-800">{stats.sleepers.length}</div>
                    <Link to="/customers" className="mt-4 text-orange-600 text-sm hover:underline block">
                        前往喚醒行銷 &rarr;
                    </Link>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center justify-between">
                    需要關注的沈睡顧客
                    <Link to="/customers" className="text-sm font-normal text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
                        查看全部 <ArrowRight className="w-4 h-4" />
                    </Link>
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {stats.sleepers.slice(0, 6).map((item: any) => (
                        <Link
                            key={item.customer.id}
                            to={`/customers/${item.customer.id}`}
                            className="border border-gray-100 rounded-xl p-4 hover:border-indigo-200 hover:bg-indigo-50 transition-all group"
                        >
                            <div className="flex justify-between items-start mb-2">
                                <div className="font-bold text-gray-800 group-hover:text-indigo-700">
                                    {item.customer.name}
                                </div>
                                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">
                                    {item.days_since_last_visit} 天未訪
                                </span>
                            </div>
                            <div className="text-sm text-gray-500 truncate">
                                上次: {item.customer.preferences || '無偏好紀錄'}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};
