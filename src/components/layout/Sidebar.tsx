import { NavLink, useLocation } from 'react-router-dom';
import {
  Eye,
  LayoutDashboard,
  Upload,
  FileText,
  Clock,
  Info,
  ChevronRight,
  Stethoscope,
} from 'lucide-react';

interface NavItem {
  to: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { to: '/upload', label: 'Image Upload', icon: <Upload size={20} /> },
  { to: '/results', label: 'Analysis Results', icon: <FileText size={20} /> },
  { to: '/history', label: 'Screening History', icon: <Clock size={20} /> },
  { to: '/about', label: 'About Project', icon: <Info size={20} /> },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 z-30
          bg-gradient-to-b from-navy-900 to-navy-800
          shadow-sidebar flex flex-col
          transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6 border-b border-white/10">
          <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center flex-shrink-0">
            <Eye size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">EfficientNet Eye Disease</h1>
            <p className="text-slate-400 text-xs">Retinal Fundus Detection</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto scrollbar-thin">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 mb-3">
            Navigation
          </p>
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={isActive ? 'sidebar-link-active' : 'sidebar-link'}
              >
                {item.icon}
                <span className="flex-1">{item.label}</span>
                {isActive && <ChevronRight size={14} className="opacity-60" />}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom info */}
        <div className="px-4 py-5 border-t border-white/10">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-2">
            <Stethoscope size={14} />
            <span className="font-medium">Research Prototype</span>
          </div>
          <p className="text-slate-500 text-xs leading-relaxed">
            Not for clinical use. College project — 40% implementation.
          </p>
        </div>
      </aside>
    </>
  );
}
