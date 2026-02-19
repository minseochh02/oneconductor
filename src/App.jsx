import React, { useMemo } from 'react';
import {
    TrendingUp,
    TrendingDown,
    DollarSign,
    Calendar,
    ArrowUpRight,
    ArrowDownRight,
    Activity,
    CreditCard,
    Building2
} from 'lucide-react';

const App = () => {
    // 시뮬레이션 데이터 및 계좌 정보
    const mockData = {
        monthlyInflow: 173117000,
        monthlyOutflow: 215432000,
        accounts: [
            { bank: "기업", id: "30306356804011", name: "운영 (011)", balance: 14863553, limit: 0, status: "Normal" },
            { bank: "기업", id: "30606356804051", name: "운영 (051)", balance: 2864614, limit: 0, status: "Normal" },
            { bank: "기업", id: "30606356801061", name: "운영 (061)", balance: 985605, limit: 0, status: "Normal" },
            { bank: "기업", id: "3060635685600016", name: "외화 (USD 016)", balance: 110216754, original: "$ 81,642.04", limit: 0, status: "Normal" },
            { bank: "기업", id: "30606356804036", name: "한도 (036)", balance: -254127000, limit: 300000000, status: "Warning" }, // DB 잔액 일치화
            { bank: "기업", id: "9220015683100031", name: "마이너스 (031)", balance: -455292442, limit: 700000000, status: "Warning" },
            { bank: "우리", id: "1005901173004", name: "우리 004", balance: 1527364, limit: 0, status: "Normal" },
            { bank: "신한", id: "140007770451", name: "신한 451", balance: 1741, limit: 0, status: "Normal" },
            { bank: "국민", id: "24660104165951", name: "국민 951", balance: 128216, limit: 100000000, status: "Normal" },
            { bank: "하나", id: "21389006003204", name: "하나 204", balance: 1719534, limit: 0, status: "Normal" },
            { bank: "하나", id: "21398007329742", name: "예비 (742)", balance: -50000000, limit: 150000000, status: "Warning" },
            { bank: "하나", id: "49791000404704", name: "하나 704", balance: 63592, limit: 0, status: "Normal" },
            { bank: "농협", id: "3010056211931", name: "농협 931", balance: 600983, limit: 0, status: "Normal" }
        ],
        dailyTransactions: [
            { date: '02-05', in: 0, out: 1200000 },
            { date: '02-06', in: 5580000, out: 6500000 },
            { date: '02-09', in: 0, out: 21000000 },
            { date: '02-10', in: 160890000, out: 185000000 },
            { date: '02-11', in: 6647000, out: 1732000 },
        ],
        categories: [
            { name: '외상대금', value: 176000000, color: '#4F46E5' },
            { name: '이자/금융', value: 20700000, color: '#EF4444' },
            { name: '사회보험/세금', value: 21500000, color: '#F59E0B' },
            { name: '기타운영비', value: 1232000, color: '#10B981' },
        ]
    };

    // 계산된 자금 현황
    const stats = useMemo(() => {
        const netCash = mockData.accounts.reduce((sum, acc) => sum + acc.balance, 0);
        const totalLimits = mockData.accounts.reduce((sum, acc) => sum + (acc.limit || 0), 0);
        const totalLiquidity = netCash + totalLimits;
        const netFlow = mockData.monthlyInflow - mockData.monthlyOutflow;

        return { netCash, totalLiquidity, netFlow };
    }, [mockData.accounts, mockData.monthlyInflow, mockData.monthlyOutflow]);

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
            {/* Header */}
            <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">CEO 자금 대시보드</h1>
                    <p className="text-slate-500 text-sm">원컨덕터 | 2026년 2월 19일 현황</p>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-medium text-slate-700">2026. 02. 05 - 2026. 02. 19</span>
                </div>
            </header>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="통합 가용 유동성"
                    value={stats.totalLiquidity.toLocaleString()}
                    unit="원"
                    subValue={`순현금: ${stats.netCash.toLocaleString()}원`}
                    icon={<DollarSign className="text-indigo-600" />}
                    trend={1.2}
                    isCurrency
                />
                <StatCard
                    title="당일 입금"
                    value={mockData.monthlyInflow.toLocaleString()}
                    unit="원"
                    icon={<TrendingUp className="text-emerald-600" />}
                    trend={12.5}
                    trendColor="text-emerald-600"
                />
                <StatCard
                    title="당일 출금"
                    value={mockData.monthlyOutflow.toLocaleString()}
                    unit="원"
                    icon={<TrendingDown className="text-rose-600" />}
                    trend={8.2}
                    trendColor="text-rose-600"
                />
                <StatCard
                    title="순현금흐름"
                    value={stats.netFlow.toLocaleString()}
                    unit="원"
                    icon={<Activity className="text-amber-600" />}
                    trend={stats.netFlow > 0 ? 5.2 : -1.5}
                />
            </div>





            {/* Account List */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-8">
                <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-indigo-500" />
                        계좌별 잔액
                    </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 divide-y md:divide-y-0 divide-slate-50">
                    {mockData.accounts.map((acc, i) => (
                        <div key={i} className={`p-4 flex items-center justify-between hover:bg-slate-50 transition-colors ${i % 2 === 0 && i < mockData.accounts.length - 2 ? 'md:border-b md:border-slate-50' : ''} ${i % 2 !== 0 && i < mockData.accounts.length - 1 ? 'md:border-b md:border-slate-50' : ''}`}>
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${acc.balance < 0 ? 'bg-rose-50' : 'bg-emerald-50'}`}>
                                    <CreditCard className={`w-5 h-5 ${acc.balance < 0 ? 'text-rose-500' : 'text-emerald-500'}`} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <p className="text-sm font-bold text-slate-800">{acc.bank} {acc.name}</p>
                                        {acc.status === "Warning" && (
                                            <span className="text-[9px] px-1.5 py-0.5 bg-rose-100 text-rose-600 rounded-full font-bold">주의</span>
                                        )}
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-mono tracking-tighter">{acc.id}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={`text-sm font-bold ${acc.balance < 0 ? 'text-rose-600' : 'text-slate-800'}`}>
                                    {acc.balance.toLocaleString()} 원
                                </p>
                                {acc.original && (
                                    <p className="text-[10px] text-indigo-500 font-medium">{acc.original}</p>
                                )}
                                {acc.limit > 0 && (
                                    <p className="text-[10px] text-slate-400 font-medium">한도: {acc.limit.toLocaleString()}</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent History */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-emerald-500" />
                            주요 입금 내역
                        </h3>
                    </div>
                    <div className="p-0">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase tracking-wider">
                                <tr>
                                    <th className="px-6 py-3 font-semibold">내용</th>
                                    <th className="px-6 py-3 font-semibold text-right">금액</th>
                                    <th className="px-6 py-3 font-semibold text-center">유형</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                <TransactionRow label="A사 제품 수출대금" amount="+85,000,000" type="Sales" isPositive />
                                <TransactionRow label="B사 부품 공급대금" amount="+45,000,000" type="Sales" isPositive />
                                <TransactionRow label="정부 연구과제 환급금" amount="+12,000,000" type="Investment" isPositive />
                                <TransactionRow label="기타 매입 환급세액" amount="+8,500,000" type="Tax" isPositive />
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <TrendingDown className="w-5 h-5 text-rose-500" />
                            주요 지출 내역
                        </h3>
                    </div>
                    <div className="p-0">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase tracking-wider">
                                <tr>
                                    <th className="px-6 py-3 font-semibold">내용</th>
                                    <th className="px-6 py-3 font-semibold text-right">금액</th>
                                    <th className="px-6 py-3 font-semibold text-center">유형</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                <TransactionRow label="원컨덕터트레이딩 (외상)" amount="-170,000,000" type="Critical" />
                                <TransactionRow label="대출이자 (지급)" amount="-20,700,000" type="High" />
                                <TransactionRow label="사회보험료 합계" amount="-15,000,000" type="Fixed" />
                                <TransactionRow label="지방/근로소득세" amount="-6,500,000" type="Tax" />
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, unit, icon, trend, isCurrency, subValue }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-slate-50 rounded-xl">{icon}</div>
            <div className={`flex items-center text-xs font-medium ${trend > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {trend > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {Math.abs(trend)}%
            </div>
        </div>
        <div>
            <p className="text-xs font-medium text-slate-500 mb-1">{title}</p>
            <div className="flex items-baseline gap-1">
                <h2 className={`text-xl font-bold ${value.startsWith('-') ? 'text-rose-600' : 'text-slate-900'}`}>{value}</h2>
                <span className="text-xs text-slate-400 font-medium">{unit}</span>
            </div>
            {subValue && <p className="text-[10px] text-slate-400 mt-1 font-medium italic">{subValue}</p>}
        </div>
    </div>
);

const TransactionRow = ({ label, amount, type, isPositive }) => {
    const typeColors = {
        Critical: "bg-rose-100 text-rose-700",
        High: "bg-amber-100 text-amber-700",
        Fixed: "bg-blue-100 text-blue-700",
        Tax: "bg-slate-100 text-slate-700",
        Sales: "bg-emerald-100 text-emerald-700",
        Investment: "bg-indigo-100 text-indigo-700"
    };

    return (
        <tr className="hover:bg-slate-50 transition-colors">
            <td className="px-6 py-4 font-medium text-slate-800">{label}</td>
            <td className={`px-6 py-4 text-right font-bold ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>{amount}</td>
            <td className="px-6 py-4 text-center">
                <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${typeColors[type] || 'bg-slate-100'}`}>
                    {type}
                </span>
            </td>
        </tr>
    );
};

export default App;
