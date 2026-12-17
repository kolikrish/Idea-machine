import { useState } from 'react';
import {
  Bookmark,
  Clock,
  Film,
  Headphones,
  Home,
  Music,
  PanelLeftClose,
  PanelLeftOpen,
  Share2,
} from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';

interface SidebarRailProps {
  onOpenSettings: () => void;
  onOpenHelp: () => void;
  onShareActive: () => void;
  hasActiveResult: boolean;
  userName: string;
  savedCount: number;
  historyCount: number;
}

export function BrandApertureLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-label="Idea Machine Logo">
      <circle cx="14" cy="14" r="3.2" fill="#111827" />
      {Array.from({ length: 12 }).map((_, idx) => {
        const angle = idx * 30;
        return (
          <line
            key={angle}
            x1="14"
            y1="3.2"
            x2="14"
            y2="8.2"
            stroke="#111827"
            strokeWidth="2.1"
            strokeLinecap="round"
            transform={`rotate(${angle} 14 14)`}
          />
        );
      })}
    </svg>
  );
}

export function SidebarRail({
  onOpenSettings,
  onOpenHelp,
  onShareActive,
  hasActiveResult,
  userName,
  savedCount,
  historyCount,
}: SidebarRailProps) {
  const { pathname } = useLocation();
  const [collapsed, setCollapsed] = useState(true);

  const navItems: Array<{
    to: string;
    label: string;
    icon: typeof Home;
    badge?: number;
    matchKit?: boolean;
  }> = [
    { to: '/', label: 'Studio Home', icon: Home, matchKit: true },
    { to: '/recent', label: 'Recent Ideas', icon: Clock, badge: historyCount },
    { to: '/saved', label: 'Saved Kits', icon: Bookmark, badge: savedCount },
    { to: '/songs', label: 'Song Releases', icon: Music },
    { to: '/films', label: 'Film & Video', icon: Film },
  ];

  const initials =
    userName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? '')
      .join('') || 'C';

  return (
    <aside
      className={`shrink-0 border-r border-[#ECEEF2] bg-white flex flex-col justify-between py-4 select-none z-20 transition-all duration-200 ${
        collapsed ? 'w-[64px] items-center' : 'w-[228px] px-3'
      }`}
    >
      <div className={`flex flex-col gap-5 w-full ${collapsed ? 'items-center' : ''}`}>
        {/* Top brand mark + collapse toggle */}
        <div
          className={`flex items-center w-full ${
            collapsed ? 'flex-col gap-3' : 'justify-between px-1'
          }`}
        >
          <NavLink
            to="/"
            title="Idea Machine Home"
            className="inline-flex items-center gap-2.5 rounded-xl hover:bg-[#F9FAFB] p-1.5 transition-colors"
          >
            <BrandApertureLogo />
            {!collapsed && (
              <span className="font-display text-[17px] text-[#111827] whitespace-nowrap">
                Idea Machine
              </span>
            )}
          </NavLink>

          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!collapsed}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer shrink-0"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-[17px] h-[17px]" strokeWidth={1.8} />
            ) : (
              <PanelLeftClose className="w-[17px] h-[17px]" strokeWidth={1.8} />
            )}
          </button>
        </div>

        {/* Primary nav items */}
        <nav className="flex flex-col gap-1.5 w-full" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.to === '/'
                ? pathname === '/' || (item.matchKit && pathname.startsWith('/kit/'))
                : pathname === item.to;
            return (
              <div
                key={item.to}
                className={`relative w-full flex ${collapsed ? 'justify-center' : ''}`}
              >
                {isActive && (
                  <span
                    className={`absolute top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-[#7C3AED] ${
                      collapsed ? 'left-0' : '-left-3'
                    }`}
                  />
                )}
                <NavLink
                  to={item.to}
                  title={collapsed ? item.label : undefined}
                  className={`relative rounded-xl flex items-center transition-all ${
                    collapsed
                      ? 'w-9 h-9 justify-center'
                      : 'w-full px-3 py-2 justify-between gap-2.5'
                  } ${
                    isActive
                      ? 'bg-[#F3E8FF] text-[#7C3AED] font-semibold'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] font-medium'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={1.8} />
                    {!collapsed && (
                      <span className="text-[13.5px] truncate">{item.label}</span>
                    )}
                  </span>
                  {typeof item.badge === 'number' &&
                    item.badge > 0 &&
                    (collapsed ? (
                      <span className="absolute -top-0.5 -right-0.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#7C3AED] text-white text-[9px] font-semibold flex items-center justify-center leading-none">
                        {item.badge > 9 ? '9+' : item.badge}
                      </span>
                    ) : (
                      <span className="min-w-[20px] h-[20px] px-1.5 rounded-full bg-[#7C3AED]/12 text-[#6D28D9] text-[11px] font-semibold flex items-center justify-center">
                        {item.badge > 99 ? '99+' : item.badge}
                      </span>
                    ))}
                </NavLink>
              </div>
            );
          })}

          <div className={`w-full flex ${collapsed ? 'justify-center' : ''}`}>
            <button
              type="button"
              onClick={onShareActive}
              disabled={!hasActiveResult}
              title={
                hasActiveResult
                  ? 'Share Release Kit (Email, WhatsApp, More)'
                  : 'Open a release kit to share'
              }
              className={`rounded-xl flex items-center text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer font-medium ${
                collapsed ? 'w-9 h-9 justify-center' : 'w-full px-3 py-2 gap-2.5'
              }`}
            >
              <Share2 className="w-[18px] h-[18px] shrink-0" strokeWidth={1.8} />
              {!collapsed && <span className="text-[13.5px] truncate">Share Kit</span>}
            </button>
          </div>
        </nav>
      </div>

      {/* Bottom utility actions */}
      <div className={`flex flex-col gap-2 w-full ${collapsed ? 'items-center' : ''}`}>
        <button
          type="button"
          onClick={onOpenHelp}
          title={collapsed ? 'Studio Guide & Shortcuts' : undefined}
          className={`rounded-xl flex items-center text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer font-medium ${
            collapsed ? 'w-9 h-9 justify-center' : 'w-full px-3 py-2 gap-2.5'
          }`}
        >
          <Headphones className="w-[18px] h-[18px] shrink-0" strokeWidth={1.8} />
          {!collapsed && <span className="text-[13.5px] truncate">Studio Guide</span>}
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          title={`${userName} — Studio Preferences`}
          className={`rounded-xl flex items-center transition-all cursor-pointer ${
            collapsed
              ? 'mt-1 w-8 h-8 justify-center'
              : 'w-full px-2.5 py-2 gap-2.5 hover:bg-[#F3F4F6]'
          }`}
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#A855F7] text-white text-[11px] font-semibold flex items-center justify-center shadow-xs shrink-0">
            {initials}
          </span>
          {!collapsed && (
            <span className="min-w-0 text-left">
              <span className="block text-[13px] font-semibold text-[#111827] truncate">
                {userName}
              </span>
              <span className="block text-[11px] text-[#6B7280] truncate">Preferences</span>
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
