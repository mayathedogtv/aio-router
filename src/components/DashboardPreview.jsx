import { motion } from 'framer-motion';
import {
    Home,
    Users,
    BarChart3,
    Settings,
    FileText,
    Search,
    Bell,
    TrendingUp,
    TrendingDown,
} from 'lucide-react';

import logo from '../assets/logo.png';

/* ─── Mini Bar Chart ─── */
function MiniBarChart({ data, color }) {
    const max = Math.max(...data);
    return (
        <div className="flex items-end gap-[3px] h-8 mt-3">
            {data.map((val, i) => (
                <div
                    key={i}
                    className="rounded-sm w-[6px]"
                    style={{
                        height: `${(val / max) * 100}%`,
                        backgroundColor: color,
                        opacity: 0.3 + (val / max) * 0.7,
                    }}
                />
            ))}
        </div>
    );
}

/* ─── Stat Card ─── */
function StatCard({ title, value, change, positive, color, barData }) {
    return (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col min-w-[180px]">
            <span className="text-xs text-gray-400 font-medium tracking-wide uppercase">{title}</span>
            <div className="flex items-end gap-2 mt-1.5">
                <span className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {value}
                </span>
                <span
                    className={`flex items-center gap-0.5 text-xs font-semibold pb-0.5 ${positive ? 'text-emerald-500' : 'text-red-500'
                        }`}
                >
                    {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {change}
                </span>
            </div>
            <MiniBarChart data={barData} color={color} />
        </div>
    );
}

/* ─── Revenue Chart ─── */
function RevenueChart() {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
    const values = [65, 40, 78, 52, 90, 60, 85, 70];
    const max = Math.max(...values);
    return (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
                    MODEL REQUESTS OVERVIEW
                </h3>
                <span className="text-xs text-gray-400 font-medium">Last 3 months</span>
            </div>
            <div className="flex items-end gap-3 h-32">
                {values.map((val, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                        <div
                            className="w-full rounded-t-md bg-gradient-to-t from-blue-500 to-indigo-400 transition-all duration-300"
                            style={{ height: `${(val / max) * 100}%` }}
                        />
                        <span className="text-[10px] text-gray-400">{months[i]}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─── Deals Table ─── */
function DealsTable() {
    const deals = [
        {
            name: 'Seedance 2.0',
            company: 'Bytedance',
            amount: '-',
            date: 'Feb 10, 2026',
            owner: 'AK',
            ownerColor: 'bg-blue-500',
            stage: 'New',
        },
        {
            name: 'Claude 4.6 Opus',
            company: 'Anthropic',
            amount: '-',
            date: 'Feb 10, 2026',
            owner: 'LM',
            ownerColor: 'bg-blue-500',
            stage: 'New',
        },
        {
            name: 'Kimi K2.5',
            company: 'Moonshot AI',
            amount: '-',
            date: 'Feb 6, 2026',
            owner: 'JD',
            ownerColor: 'bg-purple-500',
            stage: 'New',
        },
        {
            name: 'Gemini 3 Pro',
            company: 'Google',
            amount: '-',
            date: 'Jan 27, 2026',
            owner: 'SR',
            ownerColor: 'bg-orange-500',
            stage: 'Qualified',
        },
    ];

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Recent Requests From Beta Users
                </h3>
                <span className="text-xs text-blue-500 font-medium cursor-pointer hover:underline">View All</span>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-gray-50">
                            <th className="px-5 py-2.5 text-[11px] text-gray-400 font-semibold uppercase tracking-wider">Model</th>
                            <th className="px-5 py-2.5 text-[11px] text-gray-400 font-semibold uppercase tracking-wider">Company</th>
                            <th className="px-5 py-2.5 text-[11px] text-gray-400 font-semibold uppercase tracking-wider">Status</th>
                            <th className="px-5 py-2.5 text-[11px] text-gray-400 font-semibold uppercase tracking-wider hidden sm:table-cell">Date Request</th>
                            <th className="px-5 py-2.5 text-[11px] text-gray-400 font-semibold uppercase tracking-wider hidden md:table-cell">From User</th>
                            <th className="px-5 py-2.5 text-[11px] text-gray-400 font-semibold uppercase tracking-wider">Stage</th>
                        </tr>
                    </thead>
                    <tbody>
                        {deals.map((deal, i) => (
                            <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60 transition-colors">
                                <td className="px-5 py-3 text-[13px] text-gray-900 font-medium">{deal.name}</td>
                                <td className="px-5 py-3">
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 rounded bg-gray-100 flex items-center justify-center text-[9px] font-bold text-gray-500">
                                            {deal.company.charAt(0)}
                                        </div>
                                        <span className="text-[13px] text-gray-600">{deal.company}</span>
                                    </div>
                                </td>
                                <td className="px-5 py-3 text-[13px] text-gray-900 font-semibold">{deal.amount}</td>
                                <td className="px-5 py-3 text-[13px] text-gray-500 hidden sm:table-cell">{deal.date}</td>
                                <td className="px-5 py-3 hidden md:table-cell">
                                    <div
                                        className={`w-6 h-6 rounded-full ${deal.ownerColor} flex items-center justify-center text-[9px] font-bold text-white`}
                                    >
                                        {deal.owner}
                                    </div>
                                </td>
                                <td className="px-5 py-3">
                                    <span
                                        className={`inline-block px-2.5 py-0.5 text-[11px] font-semibold rounded-full ${deal.stage === 'New'
                                            ? 'bg-blue-50 text-blue-600'
                                            : deal.stage === 'Contacted'
                                                ? 'bg-amber-50 text-amber-600'
                                                : 'bg-emerald-50 text-emerald-600'
                                            }`}
                                    >
                                        {deal.stage}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

/* ─── Sidebar ─── */
function Sidebar() {
    const icons = [Home, BarChart3, Users, FileText, Settings];
    return (
        <div className="hidden sm:flex flex-col items-center gap-1 py-4 px-2 bg-white border-r border-gray-100 rounded-l-2xl">
            <img src={logo} alt="Logo" className="w-7 h-7 rounded-lg object-contain mb-3" />
            {icons.map((Icon, i) => (
                <button
                    key={i}
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${i === 0
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'
                        }`}
                >
                    <Icon size={16} strokeWidth={1.8} />
                </button>
            ))}
        </div>
    );
}

/* ─── Dashboard Header ─── */
function DashboardHeader() {
    return (
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
            <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1.5 w-48 md:w-64">
                <Search size={14} className="text-gray-400" />
                <span className="text-xs text-gray-400">Search...</span>
            </div>
            <div className="flex items-center gap-3">
                <button className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors relative">
                    <Bell size={15} />
                    <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
                </button>
                <div className="flex -space-x-1.5">
                    {['bg-blue-500', 'bg-emerald-500', 'bg-purple-500'].map((bg, i) => (
                        <div
                            key={i}
                            className={`w-7 h-7 rounded-full ${bg} border-2 border-white flex items-center justify-center text-[9px] font-bold text-white`}
                        >
                            {['AK', 'LM', 'JD'][i]}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

/* ─── Main Dashboard Preview ─── */
export default function DashboardPreview() {
    const stats = [
        {
            title: 'CLAUDE 4.6 OPUS',
            value: '1,323+',
            change: '+232.5%',
            positive: true,
            color: '#3B82F6',
            barData: [30, 50, 35, 60, 45, 70, 55, 80, 65, 90],
        },
        {
            title: 'GOOGLE GEMINI 3 PRO',
            value: '634+',
            change: '-3.2%',
            positive: false,
            color: '#EF4444',
            barData: [60, 50, 55, 40, 45, 35, 50, 30, 40, 35],
        },
        {
            title: 'SEEDANCE 2.0',
            value: '1,550+',
            change: '+423%',
            positive: true,
            color: '#10B981',
            barData: [20, 40, 30, 55, 45, 65, 50, 75, 60, 85],
        },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-5xl mx-auto px-4 pb-8"
        >
            {/* Glow effect behind dashboard */}
            <div className="absolute -inset-4 bg-gradient-to-b from-blue-500/[0.06] to-transparent rounded-3xl blur-2xl pointer-events-none" />

            <div
                className="relative bg-[#F9F9FA] rounded-2xl shadow-[0_20px_80px_rgba(0,0,0,0.45)] border border-white/20 overflow-hidden"
                style={{ fontFamily: 'Inter, sans-serif' }}
            >
                <div className="flex">
                    {/* Sidebar */}
                    <Sidebar />

                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                        <DashboardHeader />

                        <div className="p-4 md:p-5 space-y-4">
                            {/* Stats Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {stats.map((stat, i) => (
                                    <StatCard key={i} {...stat} />
                                ))}
                            </div>

                            {/* Revenue Chart */}
                            <RevenueChart />

                            {/* Deals Table */}
                            <DealsTable />
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom fade overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none rounded-b-2xl" />
        </motion.div>
    );
}
