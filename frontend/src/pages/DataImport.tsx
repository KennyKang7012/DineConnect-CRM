import React, { useState } from 'react';
import api from '@/lib/api';
import { UploadCloud, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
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

    const UploadCard = ({ title, type, description }: { title: string, type: 'customers' | 'transactions', description: string }) => (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-50 p-2 rounded-lg">
                    <UploadCloud className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
            </div>
            <p className="text-gray-500 text-sm mb-6 min-h-[40px]">{description}</p>

            <label className={clsx(
                "flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg font-medium cursor-pointer transition-colors",
                loading ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-indigo-600 text-white hover:bg-indigo-700"
            )}>
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />}
                {loading ? '處理中...' : '選擇檔案並上傳 (.xlsx)'}
                <input
                    type="file"
                    accept=".xlsx"
                    className="hidden"
                    disabled={loading}
                    onChange={(e) => e.target.files?.[0] && handleUpload(type, e.target.files[0])}
                />
            </label>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">資料匯入中心</h2>
                <p className="text-gray-500">請依序匯入顧客資料與消費紀錄，建議先匯入顧客資料以建立關聯。</p>
            </div>

            {message && (
                <div className={clsx(
                    "p-4 rounded-lg flex items-center gap-3",
                    message.type === 'success' ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                )}>
                    {message.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                    {message.text}
                </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
                <UploadCard
                    title="匯入顧客資料"
                    type="customers"
                    description="上傳包含姓名、等級、過敏備註等欄位的顧客檔案 (顧客檔案資料.xlsx)"
                />
                <UploadCard
                    title="匯入消費紀錄"
                    type="transactions"
                    description="上傳包含消費金額、餐點、日期的交易紀錄 (顧客餐飲消費紀錄.xlsx)"
                />
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                <h4 className="font-medium text-yellow-800 mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" /> 注意事項
                </h4>
                <ul className="list-disc list-inside text-sm text-yellow-700 space-y-1">
                    <li>請確保檔案格式為 .xlsx</li>
                    <li>顧客姓名必須相符才能正確關聯消費紀錄</li>
                    <li>若顧客資料重複，系統將視為同一人處理 (或根據後端邏輯略過)</li>
                </ul>
            </div>
        </div>
    );
};
