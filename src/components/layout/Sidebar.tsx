'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  LayoutDashboard, Users, ClipboardList, Award, School,
  CreditCard, TrendingUp, Network, ShieldCheck,
  BookOpen, BarChart3, Settings, Sparkles,
  ChevronDown, ChevronRight, ChevronLeft,
  X
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: number;
}

interface NavCategory {
  key: string;
  label: string;
  items: NavItem[];
}

const NAV: NavCategory[] = [
  {
    key: 'operations',
    label: 'OPERATIONS',
    items: [
      { label: 'Dashboard', href: '/candidate/dashboard', icon: LayoutDashboard },
      { label: 'Candidates', href: '/candidate', icon: Users, badge: 12 },
      { label: 'Exams', href: '/exams', icon: ClipboardList, badge: 5 },
      { label: 'Certificates', href: '/certificates', icon: Award },
      { label: 'Schools', href: '/school/candidates', icon: School },
    ],
  },
  {
    key: 'finance',
    label: 'FINANCE',
    items: [
      { label: 'Payments', href: '/payments', icon: CreditCard },
      { label: 'Payouts', href: '/payouts', icon: TrendingUp },
    ],
  },
  {
    key: 'admin',
    label: 'ADMINISTRATION',
    items: [
      { label: 'Tenants', href: '/admin/tenants', icon: Network },
      { label: 'Users & Roles', href: '/admin/users', icon: ShieldCheck },
    ],
  },
  {
    key: 'audit',
    label: 'AUDIT & COMPLIANCE',
    items: [
      { label: 'Audit Log', href: '/audit', icon: BookOpen },
      { label: 'Reports', href: '/reports', icon: BarChart3 },
    ],
  },
  {
    key: 'system',
    label: 'SYSTEM',
    items: [
      { label: 'Settings', href: '/settings', icon: Settings },
      { label: "What's New", href: '/changelog', icon: Sparkles },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  onCollapse: (v: boolean) => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export default function Sidebar({ collapsed, onCollapse, mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();

  const [openSections, setOpenSections] = useState<Record<string, boolean>>(() => {
    if (typeof window === 'undefined') return { operations: true, finance: true, admin: true, audit: true, system: true };
    try {
      const stored = localStorage.getItem('coc-nav-sections');
      return stored ? JSON.parse(stored) : { operations: true, finance: true, admin: true, audit: true, system: true };
    } catch {
      return { operations: true, finance: true, admin: true, audit: true, system: true };
    }
  });

  function toggleSection(key: string) {
    if (collapsed) return;
    setOpenSections((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      localStorage.setItem('coc-nav-sections', JSON.stringify(next));
      return next;
    });
  }

  const isActive = (href: string) =>
    href === '/candidate/dashboard'
      ? pathname === href || pathname === '/'
      : pathname.startsWith(href);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center h-16 px-4 border-b border-gray-200 dark:border-gray-700/60 flex-shrink-0 ${collapsed ? 'justify-center' : 'justify-between'}`}>
        {!collapsed && (
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center flex-shrink-0 shadow-sm">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-gray-900 dark:text-white truncate">COC Platform</p>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate">Ministry of Transport</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-base">C</span>
          </div>
        )}
        {!collapsed && (
          <button
            onClick={() => onCollapse(true)}
            className="ml-2 p-1.5 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 dark:hover:text-gray-200 flex-shrink-0"
            title="Collapse sidebar"
          >
            <ChevronLeft size={16} />
          </button>
        )}
        {collapsed && (
          <button
            onClick={() => onCollapse(false)}
            className="absolute left-14 top-4 z-10 w-6 h-6 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-amber-600 shadow-sm hidden lg:flex"
            title="Expand sidebar"
          >
            <ChevronRight size={12} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {NAV.map((category) => (
          <div key={category.key} className="mb-1">
            {/* Category header */}
            {!collapsed ? (
              <button
                onClick={() => toggleSection(category.key)}
                className="w-full flex items-center justify-between px-2 py-1.5 mb-0.5 group"
              >
                <span className="text-[10px] font-semibold tracking-wider text-gray-400 dark:text-gray-500 group-hover:text-gray-500 dark:group-hover:text-gray-400">
                  {category.label}
                </span>
                <span className="text-gray-300 dark:text-gray-600 group-hover:text-gray-400">
                  {openSections[category.key]
                    ? <ChevronDown size={12} />
                    : <ChevronRight size={12} />}
                </span>
              </button>
            ) : (
              <div className="flex justify-center py-1 mb-0.5">
                <div className="w-5 h-px bg-gray-200 dark:bg-gray-700" />
              </div>
            )}

            {/* Items */}
            {(collapsed || openSections[category.key]) && (
              <div className="space-y-0.5">
                {category.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onMobileClose}
                      title={collapsed ? item.label : undefined}
                      className={`flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm font-medium transition-all duration-100 group relative
                        ${active
                          ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
                        }
                        ${collapsed ? 'justify-center' : ''}
                      `}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-amber-500 rounded-r-full" />
                      )}
                      <Icon
                        size={18}
                        className={`flex-shrink-0 ${active ? 'text-amber-600 dark:text-amber-400' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'}`}
                      />
                      {!collapsed && (
                        <>
                          <span className="flex-1 truncate">{item.label}</span>
                          {item.badge !== undefined && (
                            <span className="ml-auto flex-shrink-0 h-5 min-w-5 px-1.5 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 text-[10px] font-semibold flex items-center justify-center">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                      {collapsed && item.badge !== undefined && (
                        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-500" />
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Bottom: version */}
      {!collapsed && (
        <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700/60 flex-shrink-0">
          <p className="text-[10px] text-gray-400 dark:text-gray-600">COC Platform v1.0.0</p>
          <p className="text-[10px] text-gray-300 dark:text-gray-700">© 2024 Ministry of Transport</p>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700/60 shadow-xl transform transition-transform duration-300 lg:hidden
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <button
          onClick={onMobileClose}
          className="absolute top-4 right-4 p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <X size={18} />
        </button>
        {sidebarContent}
      </aside>

      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex flex-col flex-shrink-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700/60 transition-all duration-300 h-screen sticky top-0 overflow-hidden
          ${collapsed ? 'w-[68px]' : 'w-[260px]'}
        `}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
