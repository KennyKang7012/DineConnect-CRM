import React, { useState, useEffect } from 'react';
import { Mail, Send, Plus, History, Eye, CheckCircle2, XCircle, Clock, Users } from 'lucide-react';
import clsx from 'clsx';

interface Campaign {
    id: number;
    subject: string;
    content: string;
    target_tier: string;
    sent_at: string;
    status: 'Draft' | 'Sent' | 'Failed';
    manual_target?: string;
}

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    switch (status) {
        case 'Sent':
            return (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
                    <CheckCircle2 className="w-3.5 h-3.5" /> 已發送
                </span>
            );
        case 'Failed':
            return (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-50 text-rose-700 border border-rose-100">
                    <XCircle className="w-3.5 h-3.5" /> 發送失敗
                </span>
            );
        default:
            return (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
                    <Clock className="w-3.5 h-3.5" /> 草稿待命
                </span>
            );
    }
};

export const Marketing: React.FC = () => {
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);
    const [isCreating, setIsCreating] = useState(false);
    const [previewMode, setPreviewMode] = useState(false);
    const [newCampaign, setNewCampaign] = useState({
        subject: '',
        content: '',
        target_tier: '所有',
        manual_target: ''
    });
    const [loading, setLoading] = useState(false);
    const [sendingId, setSendingId] = useState<number | null>(null);

    const API_BASE = import.meta.env.VITE_API_URL || '';

    useEffect(() => {
        fetchCampaigns();
    }, []);

    const fetchCampaigns = async () => {
        try {
            const response = await fetch(`${API_BASE}/api/marketing/campaigns`);
            const data = await response.json();
            setCampaigns(data);
        } catch (error) {
            console.error('Failed to fetch campaigns', error);
        }
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE}/api/marketing/campaigns`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newCampaign)
            });
            if (response.ok) {
                setIsCreating(false);
                setNewCampaign({ subject: '', content: '', target_tier: '所有', manual_target: '' });
                fetchCampaigns();
            }
        } catch (error) {
            console.error('Failed to create campaign', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSend = async (id: number) => {
        setSendingId(id);
        try {
            const response = await fetch(`${API_BASE}/api/marketing/campaigns/${id}/send`, {
                method: 'POST'
            });
            if (response.ok) {
                alert('郵件發送任務已在後台啟動！');
                fetchCampaigns();
            }
        } catch (error) {
            console.error('Failed to send campaign', error);
        } finally {
            setSendingId(null);
        }
    };

    const renderPreview = (content: string) => {
        return content.replace(/\{\{\s*name\s*\}\}/g, '<span class="text-indigo-600 font-bold">王小明</span>');
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight">電郵行銷</h2>
                    <p className="text-slate-500 mt-1">針對特定節日或客群發送專屬優惠與促銷郵件。</p>
                </div>
                <button
                    onClick={() => setIsCreating(true)}
                    className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-200 transition-all active:scale-95"
                >
                    <Plus className="w-5 h-5" /> 建立新活動
                </button>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: '累積發送次數', value: campaigns.length, icon: History, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: '已成功發送', value: campaigns.filter(c => c.status === 'Sent').length, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: '待發送草稿', value: campaigns.filter(c => c.status === 'Draft').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-5">
                        <div className={clsx("p-3 rounded-xl", stat.bg)}>
                            <stat.icon className={clsx("w-6 h-6", stat.color)} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                            <p className="text-2xl font-display font-bold text-slate-900">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content */}
            <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                        <History className="w-5 h-5 text-indigo-500" /> 歷史發送紀錄
                    </h3>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-slate-400 text-[13px] font-bold uppercase tracking-wider border-b border-slate-100">
                                <th className="px-8 py-5">活動主旨</th>
                                <th className="px-6 py-5">目標客群</th>
                                <th className="px-6 py-5">發送時間</th>
                                <th className="px-6 py-5">狀態</th>
                                <th className="px-8 py-5 text-right">操作</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {campaigns.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-8 py-12 text-center text-slate-400">目前尚無行銷紀錄</td>
                                </tr>
                            ) : (
                                campaigns.map((campaign) => (
                                    <tr key={campaign.id} className="group hover:bg-slate-50/80 transition-colors">
                                        <td className="px-8 py-5 font-semibold text-slate-900">{campaign.subject}</td>
                                        <td className="px-6 py-5">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                                                {campaign.manual_target ? `測試: ${campaign.manual_target}` : campaign.target_tier}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-slate-500 text-sm">
                                            {campaign.sent_at ? new Date(campaign.sent_at).toLocaleString('zh-TW') : '—'}
                                        </td>
                                        <td className="px-6 py-5">
                                            <StatusBadge status={campaign.status} />
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            {campaign.status === 'Draft' && (
                                                <button
                                                    onClick={() => handleSend(campaign.id)}
                                                    disabled={sendingId === campaign.id}
                                                    className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 font-bold text-sm transition-colors disabled:opacity-50"
                                                >
                                                    {sendingId === campaign.id ? '發送中...' : <><Send className="w-4 h-4" /> 執行發送</>}
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Create Modal */}
            {isCreating && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                                <Plus className="w-6 h-6 text-indigo-600" /> 建立新行銷活動
                            </h3>
                            <button onClick={() => setIsCreating(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                                <XCircle className="w-6 h-6" />
                            </button>
                        </div>

                        <form onSubmit={handleCreate} className="p-8 space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2 col-span-2 md:col-span-1">
                                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <Mail className="w-4 h-4" /> 郵件主旨
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="例如：本月壽星專屬 85 折優惠！"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300"
                                        value={newCampaign.subject}
                                        onChange={(e) => setNewCampaign({ ...newCampaign, subject: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2 col-span-2 md:col-span-1">
                                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <Users className="w-4 h-4" /> 目標客群
                                    </label>
                                    <select
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all bg-white"
                                        value={newCampaign.target_tier}
                                        onChange={(e) => setNewCampaign({ ...newCampaign, target_tier: e.target.value })}
                                    >
                                        <option value="所有">所有客戶</option>
                                        <option value="鑽石">鑽石級客戶</option>
                                        <option value="黃金">黃金級客戶</option>
                                        <option value="一般">一般客戶</option>
                                        <option value="沉睡">沉睡客戶</option>
                                        <option value="手動測試">手動測試 (透過下方欄位)</option>
                                    </select>
                                </div>
                            </div>

                            {newCampaign.target_tier === '手動測試' && (
                                <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                                    <label className="text-sm font-bold text-rose-600 flex items-center gap-2">
                                        <Mail className="w-4 h-4" /> 測試收件人 Email
                                    </label>
                                    <input
                                        required
                                        type="email"
                                        placeholder="請輸入您的測試信箱，例如：name@example.com"
                                        className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:ring-4 focus:ring-rose-50 focus:border-rose-500 outline-none transition-all"
                                        value={newCampaign.manual_target}
                                        onChange={(e) => setNewCampaign({ ...newCampaign, manual_target: e.target.value })}
                                    />
                                    <p className="text-[11px] text-rose-400">
                                        注意：Resend 免費帳號只能發送給您註冊時使用的驗證信箱。
                                    </p>
                                </div>
                            )}

                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm font-bold text-slate-700">郵件內容 (HTML 支援)</label>
                                    <button
                                        type="button"
                                        onClick={() => setPreviewMode(!previewMode)}
                                        className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                                    >
                                        <Eye className="w-3.5 h-3.5" /> {previewMode ? '返回編輯' : '即時預覽'}
                                    </button>
                                </div>

                                {previewMode ? (
                                    <div className="w-full min-h-[200px] p-6 rounded-xl border border-slate-200 bg-slate-50 overflow-y-auto prose prose-indigo max-w-none">
                                        <div dangerouslySetInnerHTML={{ __html: renderPreview(newCampaign.content || '門市優惠活動實施中！') }} />
                                    </div>
                                ) : (
                                    <textarea
                                        required
                                        rows={8}
                                        placeholder="可以使用 {{ name }} 來帶入客戶姓名，例如：親愛的 {{ name }} 您好..."
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all font-mono text-sm"
                                        value={newCampaign.content}
                                        onChange={(e) => setNewCampaign({ ...newCampaign, content: e.target.value })}
                                    />
                                )}
                                <p className="text-[11px] text-slate-400 bg-slate-50 p-2 rounded-lg border border-slate-100">
                                    提示：支援 HTML 標籤。使用 <code className="bg-white px-1 border rounded text-indigo-600">{"{{ name }}"}</code> 會自動替換為收件人姓名。
                                </p>
                            </div>

                            <div className="flex items-center gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsCreating(false)}
                                    className="flex-1 py-3 px-6 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-colors"
                                >
                                    取消
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 py-3 px-6 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
                                >
                                    {loading ? '處理中...' : <><CheckCircle2 className="w-5 h-5" /> 儲存活動草稿</>}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

