import { Menu, Bell, User, Eye } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/upload': 'Image Upload & Screening',
  '/results': 'Analysis Results',
  '/history': 'Screening History',
  '/about': 'About the Project',
};

interface TopNavProps {
  onMenuClick: () => void;
}

export default function TopNav({ onMenuClick }: TopNavProps) {
  const location = useLocation();
  const pageTitle = PAGE_TITLES[location.pathname] ?? 'RetinaAI';

  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="flex items-center justify-between px-4 sm:px-6 py-4">
        {/* Left: hamburger + page title */}
        <div className="flex items-center gap-4">
          <button
            id="sidebar-toggle-btn"
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu size={20} className="text-navy-700" />
          </button>

          {/* Mobile logo */}
          <Link to="/" className="lg:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center">
              <Eye size={16} className="text-white" />
            </div>
            <span className="font-bold text-navy-800 text-sm">EfficientNet Eye Disease</span>
          </Link>

          <h2 className="hidden sm:block text-lg font-semibold text-navy-800">
            {pageTitle}
          </h2>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-2">
          {/* Demo badge */}
          <span className="hidden sm:inline-flex badge-demo text-xs">
            Demo Mode
          </span>

          <button
            id="notifications-btn"
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative"
            aria-label="Notifications"
          >
            <Bell size={18} className="text-gray-500" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-teal-500 rounded-full" />
          </button>

          <button
            id="user-profile-btn"
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="User profile"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center">
              <User size={14} className="text-white" />
            </div>
            <span className="hidden sm:block text-sm font-medium text-navy-700">
              Researcher
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
