'use client';

import {
  Users, ClipboardList, Award, CreditCard, Clock,
  TrendingUp, TrendingDown, Minus, Car, RefreshCw,
  CheckCircle, XCircle, AlertTriangle, ArrowUpRight,
  Calendar, MapPin, MoreHorizontal, Activity
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────
interface StatCard {
  title: string;
  value: string | number;
  unit?: string;
  change: number;
  changeLabel: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
}

interface ActivityEvent {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  text: string;
  sub: string;
  time: string;
}

interface ExamSlot {
  time: string;
  type: 'Theory' | 'Practical';
  center: string;
  count: number;
}

interface School {
  name: string;
  region: string;
  passRate: number;
  total: number;
  trend: number;
}

// ─── Data ────────────────────────────────────────────────────
const STATS: StatCard[] = [
  {
    title: 'New Candidates', value: 47, changeLabel: 'vs yesterday',
    change: 12, icon: Users, iconColor: 'text-blue-600 dark:text-blue-400',
    iconBg: 'bg-blue-50 dark:bg-blue-950/50',
  },
  {
    title: 'Exams Today', value: 86, changeLabel: 'scheduled',
    change: 5, icon: ClipboardList, iconColor: 'text-amber-600 dark:text-amber-400',
    iconBg: 'bg-amber-50 dark:bg-amber-950/50',
  },
  {
    title: 'Certs Issued', value: 34, changeLabel: 'today',
    change: 8, icon: Award, iconColor: 'text-emerald-600 dark:text-emerald-400',
    iconBg: 'bg-emerald-50 dark:bg-emerald-950/50',
  },
  {
    title: 'Revenue Today', value: '42,850', unit: 'ETB', changeLabel: 'vs yesterday',
    change: 18, icon: CreditCard, iconColor: 'text-violet-600 dark:text-violet-400',
    iconBg: 'bg-violet-50 dark:bg-violet-950/50',
  },
  {
    title: 'Pending Reviews', value: 156, changeLabel: 'awaiting',
    change: -3, icon: Clock, iconColor: 'text-orange-600 dark:text-orange-400',
    iconBg: 'bg-orange-50 dark:bg-orange-950/50',
  },
  {
    title: 'Theory Pass Rate', value: '73%', changeLabel: 'this week',
    change: 2, icon: CheckCircle, iconColor: 'text-teal-600 dark:text-teal-400',
    iconBg: 'bg-teal-50 dark:bg-teal-950/50',
  },
  {
    title: 'Practical Pass Rate', value: '68%', changeLabel: 'this week',
    change: -1, icon: Car, iconColor: 'text-indigo-600 dark:text-indigo-400',
    iconBg: 'bg-indigo-50 dark:bg-indigo-950/50',
  },
  {
    title: 'Sync Pending', value: 3, changeLabel: 'offline sessions',
    change: 0, icon: RefreshCw, iconColor: 'text-rose-600 dark:text-rose-400',
    iconBg: 'bg-rose-50 dark:bg-rose-950/50',
  },
];

const ACTIVITY: ActivityEvent[] = [
  { id: '1', type: 'success', text: 'Certificate COC-A4F7B2 issued', sub: 'Abebe Girma — Class B', time: '2m ago' },
  { id: '2', type: 'info', text: 'Theory exam started', sub: 'Addis Center #3 — 24 candidates', time: '18m ago' },
  { id: '3', type: 'success', text: 'Practical exam passed', sub: 'Tigist Haile — Score 84%', time: '34m ago' },
  { id: '4', type: 'warning', text: 'Offline sync pending', sub: '3 sessions from field examiners', time: '1h ago' },
  { id: '5', type: 'info', text: 'Payment received 450 ETB', sub: 'Exam fee — Ref #PAY-29183', time: '1h 12m ago' },
  { id: '6', type: 'error', text: 'Theory exam failed', sub: 'Dawit Tadesse — Score 48%', time: '2h ago' },
  { id: '7', type: 'success', text: 'New school enrolled', sub: 'Addis Driving Academy, AA', time: '3h ago' },
  { id: '8', type: 'info', text: '12 candidates registered', sub: 'Morning registration batch', time: '4h ago' },
];

const EXAM_SLOTS: ExamSlot[] = [
  { time: '09:00', type: 'Theory', center: 'Bole Exam Center', count: 31 },
  { time: '11:00', type: 'Practical', center: 'AAU Driving Range', count: 8 },
  { time: '13:30', type: 'Theory', center: 'Addis Center #3', count: 24 },
  { time: '15:00', type: 'Practical', center: 'Megenagna Center', count: 6 },
];

const TOP_SCHOOLS: School[] = [
  { name: 'Addis Driving Academy', region: 'Addis Ababa', passRate: 92, total: 847, trend: 3 },
  { name: 'National Transport School', region: 'Addis Ababa', passRate: 88, total: 612, trend: 1 },
  { name: 'Blue Sky Driving Center', region: 'Oromia', passRate: 85, total: 429, trend: -2 },
  { name: 'Ethiopian Road Safety Inst.', region: 'Addis Ababa', passRate: 83, total: 384, trend: 0 },
  { name: 'Dire Dawa Driving School', region: 'Dire Dawa', passRate: 79, total: 271, trend: 4 },
];

// ─── Sub-components ───────────────────────────────────────────
function TrendBadge({ change }: { change: number }) {
  if (change === 0) return (
    <span className="flex items-center gap-0.5 text-gray-400 text-xs font-medium">
      <Minus size={12} /> 0%
    </span>
  );
  const up = change > 0;
  return (
    <span className={`flex items-center gap-0.5 text-xs font-semibold ${up ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
      {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
      {Math.abs(change)}%
    </span>
  );
}

function ActivityDot({ type }: { type: ActivityEvent['type'] }) {
  const cls = {
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  }[type];
  return (
    <span className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${cls}`} />
  );
}

function PassRateBar({ rate }: { rate: number }) {
  const color = rate >= 85 ? 'bg-emerald-500' : rate >= 70 ? 'bg-amber-500' : 'bg-red-500';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${rate}%` }} />
      </div>
      <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 w-8 text-right">{rate}%</span>
    </div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────
export default function DashboardPage() {
  return (
    <div className="p-4 md:p-6 space-y-6 max-w-[1600px] mx-auto">

      {/* Welcome bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Good morning, Abelti 👋
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Here's what's happening across the platform today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-medium border border-emerald-100 dark:border-emerald-900">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live — refreshes every 30s
          </span>
        </div>
      </div>

      {/* Stat cards grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700/60 p-4 hover:shadow-md dark:hover:shadow-gray-900 transition-shadow group cursor-default"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-9 h-9 rounded-lg ${stat.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={18} className={stat.iconColor} />
                </div>
                <TrendBadge change={stat.change} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white leading-none">
                  {stat.value}
                  {stat.unit && <span className="text-sm font-medium text-gray-400 ml-1">{stat.unit}</span>}
                </p>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">{stat.title}</p>
                <p className="text-[10px] text-gray-400 dark:text-gray-600 mt-0.5">{stat.changeLabel}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle row: Activity + Exam Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

        {/* Recent Activity */}
        <div className="lg:col-span-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700/60 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-amber-500" />
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
            </div>
            <button className="text-xs text-amber-600 dark:text-amber-400 hover:underline font-medium flex items-center gap-1">
              View all <ArrowUpRight size={12} />
            </button>
          </div>
          <div className="divide-y divide-gray-50 dark:divide-gray-800/60">
            {ACTIVITY.map((event) => (
              <div key={event.id} className="flex items-start gap-3 px-5 py-3 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                <ActivityDot type={event.type} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800 dark:text-gray-200 font-medium truncate">{event.text}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 truncate">{event.sub}</p>
                </div>
                <span className="text-[11px] text-gray-400 flex-shrink-0 mt-0.5">{event.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Exam Schedule */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700/60 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-amber-500" />
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Today's Schedule</h3>
            </div>
            <span className="text-xs text-gray-400 dark:text-gray-500">
              {new Date().toLocaleDateString('en-ET', { month: 'short', day: 'numeric' })}
            </span>
          </div>
          <div className="p-4 space-y-3">
            {EXAM_SLOTS.map((slot, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex-shrink-0 text-center">
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{slot.time}</p>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                      slot.type === 'Theory'
                        ? 'bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                        : 'bg-orange-100 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300'
                    }`}>
                      {slot.type}
                    </span>
                    <span className="text-[10px] text-gray-400 font-medium">{slot.count} candidates</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                    <MapPin size={11} />
                    <span className="truncate">{slot.center}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Capacity overview */}
          <div className="mx-4 mb-4 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/50">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 mb-1">Total Capacity Today</p>
            <div className="flex items-center justify-between">
              <p className="text-xl font-bold text-amber-700 dark:text-amber-400">69 <span className="text-sm font-normal">candidates</span></p>
              <span className="text-xs text-amber-600 dark:text-amber-400">4 sessions</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row: Top Schools + Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Top Schools */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700/60 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <Award size={16} className="text-amber-500" />
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Top Performing Schools</h3>
            </div>
            <button className="p-1 rounded text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
              <MoreHorizontal size={16} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <th className="text-left px-5 py-2.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wide">#</th>
                  <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wide">School</th>
                  <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Region</th>
                  <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wide w-36">Pass Rate</th>
                  <th className="text-right px-5 py-2.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Certs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800/60">
                {TOP_SCHOOLS.map((school, i) => (
                  <tr key={school.name} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                    <td className="px-5 py-3 text-sm font-bold text-gray-400 dark:text-gray-600">#{i + 1}</td>
                    <td className="px-3 py-3">
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate max-w-[160px]">{school.name}</p>
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">{school.region}</span>
                    </td>
                    <td className="px-3 py-3 w-36">
                      <PassRateBar rate={school.passRate} />
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{school.total.toLocaleString()}</span>
                        {school.trend !== 0 && (
                          <span className={`text-[10px] font-medium ${school.trend > 0 ? 'text-emerald-500' : 'text-red-400'}`}>
                            {school.trend > 0 ? '+' : ''}{school.trend}%
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column: Quick summaries */}
        <div className="space-y-4">
          {/* Exam outcomes donut-like summary */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700/60 p-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Today's Exam Outcomes</h3>
            <div className="space-y-3">
              {[
                { label: 'Theory Passed', value: 43, total: 59, color: 'bg-emerald-500', icon: CheckCircle, iconColor: 'text-emerald-500' },
                { label: 'Theory Failed', value: 16, total: 59, color: 'bg-red-400', icon: XCircle, iconColor: 'text-red-400' },
                { label: 'Practical Passed', value: 18, total: 27, color: 'bg-blue-500', icon: CheckCircle, iconColor: 'text-blue-500' },
                { label: 'Practical Failed', value: 9, total: 27, color: 'bg-orange-400', icon: AlertTriangle, iconColor: 'text-orange-400' },
              ].map((row) => {
                const Icon = row.icon;
                const pct = Math.round((row.value / row.total) * 100);
                return (
                  <div key={row.label}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <Icon size={13} className={row.iconColor} />
                        <span className="text-xs text-gray-600 dark:text-gray-400">{row.label}</span>
                      </div>
                      <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{row.value}<span className="text-gray-400 font-normal">/{row.total}</span></span>
                    </div>
                    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${row.color}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Region breakdown */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700/60 p-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Candidates by Region</h3>
            <div className="space-y-2">
              {[
                { region: 'Addis Ababa', count: 1842, pct: 38 },
                { region: 'Oromia', count: 1247, pct: 26 },
                { region: 'Amhara', count: 864, pct: 18 },
                { region: 'SNNPR', count: 528, pct: 11 },
                { region: 'Other', count: 341, pct: 7 },
              ].map((r) => (
                <div key={r.region} className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 dark:text-gray-400 w-24 truncate">{r.region}</span>
                  <div className="flex-1 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-amber-400" style={{ width: `${r.pct}%` }} />
                  </div>
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400 w-10 text-right">{r.count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
