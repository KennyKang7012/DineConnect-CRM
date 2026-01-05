import React, { useState } from 'react';
import api from '@/lib/api';
import { UploadCloud, CheckCircle, AlertCircle, Loader2, FileSpreadsheet, Info, ArrowRight, ShieldCheck } from 'lucide-react';
import clsx from 'clsx';

export const DataImport: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const handleUpload = async (type: 'customers' | 'transactions', file: File) => {
        if (!file) return;

        setLoading(true);
        setMessage(null);

        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await api.post(`/upload/${type}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setMessage({ type: 'success', text: res.data.message });
        } catch (err: any) {
            setMessage({ type: 'error', text: err.response?.data?.detail || '上傳失敗，請稍後再試' });
        } finally {
            setLoading(false);
        }
    };

    const UploadCard = ({ title, type, description, step }: { title: string, type: 'customers' | 'transactions', description: string, step: number }) => (
        <div className="group bg-white p-10 rounded-[2.5rem] border border-slate-200/60 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-100 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                <FileSpreadsheet className="w-32 h-32" />
            </div>

            <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-display font-bold text-xl shadow-lg shadow-indigo-200">
                        {step}
                    </div>
                    <div>
                        <h3 className="font-display font-bold text-xl text-slate-800 tracking-tight">{title}</h3>
                        <div className="text-indigo-500 text-[11px] font-bold uppercase tracking-widest mt-0.5">Step {step}</div>
                    </div>
                </div>

                <p className="text-slate-500 text-sm leading-relaxed mb-10 min-h-[48px] max-w-xs">{description}</p>

                <label className={clsx(
                    "flex items-center justify-center gap-2.5 w-full py-4 px-6 rounded-2xl font-bold transition-all duration-200 shadow-sm",
                    loading
                        ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                        : "bg-white border border-slate-200 text-slate-700 hover:border-indigo-600 hover:text-indigo-600 hover:bg-indigo-50/30 cursor-pointer active:scale-[0.98]"
                )}>
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <UploadCloud className="w-5 h-5" />}
                    {loading ? '正在處理數據...' : '選擇 Excel 點擊上傳'}
                    <input
                        type="file"
                        accept=".xlsx"
                        className="hidden"
                        disabled={loading}
                        onChange={(e) => e.target.files?.[0] && handleUpload(type, e.target.files[0])}
                    />
                </label>
            </div>
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
                <div>
                    <h2 className="text-4xl font-display font-bold text-slate-800 tracking-tight">資料匯入中心</h2>
                    <p className="text-slate-400 mt-3 flex items-center gap-2 font-medium">
                        <ShieldCheck className="w-5 h-5 text-emerald-500" />
                        安全地將您的顧客資料與消費紀錄整合至系統中
                    </p>
                </div>
                {message && (
                    <div className={clsx(
                        "p-4 px-6 rounded-2xl flex items-center gap-3 animate-in fade-in zoom-in duration-300 shadow-sm border",
                        message.type === 'success' ? "bg-emerald-50 text-emerald-800 border-emerald-100" : "bg-rose-50 text-rose-800 border-rose-100"
                    )}>
                        {message.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                        <span className="font-bold text-sm">{message.text}</span>
                    </div>
                )}
            </div>

            <div className="grid md:grid-cols-2 gap-8 relative items-stretch">
                <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 border-4 border-white shadow-sm ring-8 ring-slate-50/50">
                        <ArrowRight className="w-8 h-8" />
                    </div>
                </div>

                <UploadCard
                    title="顧客基本資料"
                    type="customers"
                    step={1}
                    description="匯入顧客的姓名、性別、等級與過敏備註。這是系統分析的基礎背景。"
                />
                <UploadCard
                    title="餐飲消費紀錄"
                    step={2}
                    type="transactions"
                    description="匯入每筆交易的金額、餐點內容與滿意度評分。用於生成 360 度消費畫像。"
                />
            </div>

            <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
                <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md">
                        <Info className="w-8 h-8 text-indigo-300" />
                    </div>
                    <div className="flex-1">
                        <h4 className="font-display font-bold text-xl mb-2 flex items-center gap-2">
                            輕鬆匯入指南
                        </h4>
                        <div className="grid md:grid-cols-3 gap-6 text-sm text-indigo-100/60 font-medium leading-relaxed mt-4">
                            <div className="flex gap-3">
                                <span className="text-white font-bold">01.</span>
                                <div>請務必確保檔案為 <code className="text-white bg-white/10 px-1.5 rounded">.xlsx</code> 格式，避免使用 .csv 導致亂碼。</div>
                            </div>
                            <div className="flex gap-3 border-l border-white/10 pl-6">
                                <span className="text-white font-bold">02.</span>
                                <div>顧客姓名必須在兩份檔案中「完全一致」，系統才能精準建立關聯分析。</div>
                            </div>
                            <div className="flex gap-3 border-l border-white/10 pl-6">
                                <span className="text-white font-bold">03.</span>
                                <div>重複匯入同名顧客時，系統將視為同一人，並自動更新最新的等級與備註。</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
