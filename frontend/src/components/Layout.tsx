import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Users, Upload, LayoutDashboard, Utensils, Bell, Settings, Mail } from 'lucide-react';
import clsx from 'clsx';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const location = useLocation();

    const navItems = [
        { label: '總覽 Dashboard', path: '/', icon: LayoutDashboard },
        { label: '顧客列表', path: '/customers', icon: Users },
        { label: '電郵行銷', path: '/marketing', icon: Mail },
        { label: '資料匯入', path: '/import', icon: Upload },
    ];

    return (
        <div className="min-h-screen bg-[#f8fafc] flex">
            {/* Sidebar */}
            <aside className="w-72 bg-white border-r border-slate-200/60 flex flex-col sticky top-0 h-screen transition-all duration-300 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
                <div className="p-8 pb-10 flex items-center gap-4">
                    <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
                        <Utensils className="w-6 h-6 text-white" />
                    </div>
                    <span className="font-display font-bold text-2xl tracking-tight text-slate-800">食客 CRM</span>
                </div>

                <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto">
                    <div className="px-4 mb-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">主要選單</div>
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={clsx(
                                    'group flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200',
                                    isActive
                                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                )}
                            >
                                <Icon className={clsx("w-5 h-5", isActive ? "text-white" : "text-slate-400 group-hover:text-slate-600")} />
                                <span className="font-medium text-[15px]">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-6 mt-auto">
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">K</div>
                            <div className="flex-1 overflow-hidden">
                                <div className="text-sm font-semibold text-slate-900 truncate">Kenny Kang</div>
                                <div className="text-xs text-slate-500 truncate">Administrator</div>
                            </div>
                        </div>
                        <button className="w-full text-xs text-indigo-600 font-bold hover:text-indigo-700 p-1 flex items-center justify-center gap-1 transition-colors">
                            <Settings className="w-3 h-3" /> 帳號設定
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="h-20 bg-white/70 backdrop-blur-md border-b border-slate-200/60 px-10 flex items-center justify-between sticky top-0 z-40">
                    <h1 className="font-display text-xl font-bold text-slate-800">
                        {navItems.find(i => i.path === location.pathname)?.label || '專案中心'}
                    </h1>
                    <div className="flex items-center gap-5">
                        <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="h-6 w-px bg-slate-200"></div>
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-slate-600">{new Date().toLocaleDateString('zh-TW', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                        </div>
                    </div>
                </header>
                <main className="flex-1 overflow-y-auto p-10 max-w-[1600px] mx-auto w-full scroll-smooth">
                    {children}
                </main>
            </div>
        </div>
    );
};
