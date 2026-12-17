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
  X,
} from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';

interface SidebarRailProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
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
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      className="text-[#111827] dark:text-[#F9FAFB]"
      aria-label="Idea Machine Logo"
    >
      <circle cx="14" cy="14" r="3.2" fill="currentColor" />
      {Array.from({ length: 12 }).map((_, idx) => {
        const angle = idx * 30;
        return (
          <line
            key={angle}
            x1="14"
            y1="3.2"
            x2="14"
            y2="8.2"
            stroke="currentColor"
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
  mobileOpen,
  onCloseMobile,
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

  const renderSidebarBody = (isCollapsed: boolean, isMobileDrawer: boolean) => (
    <>
      <div className={`flex flex-col gap-5 w-full ${isCollapsed ? 'items-center' : ''}`}>
        {/* Top brand mark + collapse/close toggle */}
        <div
          className={`flex items-center w-full ${
            isCollapsed ? 'flex-col gap-3' : 'justify-between px-1'
          }`}
        >
          <NavLink
            to="/"
            onClick={isMobileDrawer ? onCloseMobile : undefined}
            title="Idea Machine Home"
            className="inline-flex items-center gap-2.5 rounded-xl hover:bg-[#F9FAFB] dark:hover:bg-[#1A1E29] p-1.5 transition-colors"
          >
            <BrandApertureLogo />
            {!isCollapsed && (
              <span className="font-display text-[17px] text-[#111827] dark:text-[#F9FAFB] whitespace-nowrap">
                Idea Machine
              </span>
            )}
          </NavLink>

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="w-8 h-8 rounded-xl flex items-center justify-center text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white hover:bg-[#F3F4F6] dark:hover:bg-[#1A1E29] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-[18px] h-[18px]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!isCollapsed}
              className="w-8 h-8 rounded-xl flex items-center justify-center text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white hover:bg-[#F3F4F6] dark:hover:bg-[#1A1E29] transition-colors cursor-pointer shrink-0"
            >
              {isCollapsed ? (
                <PanelLeftOpen className="w-[17px] h-[17px]" strokeWidth={1.8} />
              ) : (
                <PanelLeftClose className="w-[17px] h-[17px]" strokeWidth={1.8} />
              )}
            </button>
          )}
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
                className={`relative w-full flex ${isCollapsed ? 'justify-center' : ''}`}
              >
                {isActive && (
                  <span
                    className={`absolute top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-[#7C3AED] dark:bg-[#A78BFA] ${
                      isCollapsed ? 'left-0' : '-left-3'
                    }`}
                  />
                )}
                <NavLink
                  to={item.to}
                  onClick={isMobileDrawer ? onCloseMobile : undefined}
                  title={isCollapsed ? item.label : undefined}
                  className={`relative rounded-xl flex items-center transition-all ${
                    isCollapsed
                      ? 'w-9 h-9 justify-center'
                      : 'w-full px-3 py-2.5 justify-between gap-2.5'
                  } ${
                    isActive
                      ? 'bg-[#F3E8FF] dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#C4B5FD] font-semibold'
                      : 'text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F9FAFB] hover:bg-[#F3F4F6] dark:hover:bg-[#1A1E29] font-medium'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={1.8} />
                    {!isCollapsed && (
                      <span className="text-[13.5px] truncate">{item.label}</span>
                    )}
                  </span>
                  {typeof item.badge === 'number' &&
                    item.badge > 0 &&
                    (isCollapsed ? (
                      <span className="absolute -top-0.5 -right-0.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#7C3AED] text-white text-[9px] font-semibold flex items-center justify-center leading-none">
                        {item.badge > 9 ? '9+' : item.badge}
                      </span>
                    ) : (
                      <span className="min-w-[20px] h-[20px] px-1.5 rounded-full bg-[#7C3AED]/12 dark:bg-[#7C3AED]/25 text-[#6D28D9] dark:text-[#DDD6FE] text-[11px] font-semibold flex items-center justify-center">
                        {item.badge > 99 ? '99+' : item.badge}
                      </span>
                    ))}
                </NavLink>
              </div>
            );
          })}

          <div className={`w-full flex ${isCollapsed ? 'justify-center' : ''}`}>
            <button
              type="button"
              onClick={() => {
                onShareActive();
                if (isMobileDrawer) onCloseMobile();
              }}
              disabled={!hasActiveResult}
              title={
                hasActiveResult
                  ? 'Share Release Kit (Email, WhatsApp, More)'
                  : 'Open a release kit to share'
              }
              className={`rounded-xl flex items-center text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F9FAFB] hover:bg-[#F3F4F6] dark:hover:bg-[#1A1E29] disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer font-medium ${
                isCollapsed ? 'w-9 h-9 justify-center' : 'w-full px-3 py-2.5 gap-2.5'
              }`}
            >
              <Share2 className="w-[18px] h-[18px] shrink-0" strokeWidth={1.8} />
              {!isCollapsed && <span className="text-[13.5px] truncate">Share Kit</span>}
            </button>
          </div>
        </nav>
      </div>

      {/* Bottom utility actions */}
      <div className={`flex flex-col gap-2 w-full ${isCollapsed ? 'items-center' : ''}`}>
        <button
          type="button"
          onClick={() => {
            onOpenHelp();
            if (isMobileDrawer) onCloseMobile();
          }}
          title={isCollapsed ? 'Studio Guide & Shortcuts' : undefined}
          className={`rounded-xl flex items-center text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F9FAFB] hover:bg-[#F3F4F6] dark:hover:bg-[#1A1E29] transition-colors cursor-pointer font-medium ${
            isCollapsed ? 'w-9 h-9 justify-center' : 'w-full px-3 py-2.5 gap-2.5'
          }`}
        >
          <Headphones className="w-[18px] h-[18px] shrink-0" strokeWidth={1.8} />
          {!isCollapsed && <span className="text-[13.5px] truncate">Studio Guide</span>}
        </button>

        <button
          type="button"
          onClick={() => {
            onOpenSettings();
            if (isMobileDrawer) onCloseMobile();
          }}
          title={`${userName} — Studio Preferences`}
          className={`rounded-xl flex items-center transition-all cursor-pointer ${
            isCollapsed
              ? 'mt-1 w-8 h-8 justify-center'
              : 'w-full px-2.5 py-2 gap-2.5 hover:bg-[#F3F4F6] dark:hover:bg-[#1A1E29]'
          }`}
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#A855F7] text-white text-[11px] font-semibold flex items-center justify-center shadow-xs shrink-0">
            {initials}
          </span>
          {!isCollapsed && (
            <span className="min-w-0 text-left">
              <span className="block text-[13px] font-semibold text-[#111827] dark:text-[#F9FAFB] truncate">
                {userName}
              </span>
              <span className="block text-[11px] text-[#6B7280] dark:text-[#9CA3AF] truncate">
                Preferences
              </span>
            </span>
          )}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <aside
        className={`hidden md:flex shrink-0 border-r border-[#ECEEF2] dark:border-[#1F2430] bg-white dark:bg-[#0D0F14] flex-col justify-between py-4 select-none z-20 transition-all duration-200 ${
          collapsed ? 'w-[64px] items-center' : 'w-[228px] px-3'
        }`}
      >
        {renderSidebarBody(collapsed, false)}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-[264px] max-w-[82vw] h-full bg-white dark:bg-[#0D0F14] border-r border-[#ECEEF2] dark:border-[#1F2430] shadow-2xl flex flex-col justify-between py-4 px-3.5 select-none z-10 overflow-y-auto">
            {renderSidebarBody(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
