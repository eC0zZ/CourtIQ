
import { NavLink } from 'react-router-dom';

import {
  LayoutDashboard,
  Users,
  GitCompareArrows,
  Heart,
  X
} from 'lucide-react';

const navigation = [
  {
    name: 'Dashboard',
    path: '/',
    icon: LayoutDashboard
  },
  {
    name: 'Players',
    path: '/players',
    icon: Users
  },
  {
    name: 'Compare',
    path: '/compare',
    icon: GitCompareArrows
  },
  {
    name: 'Favorites',
    path: '/favorites',
    icon: Heart
  }
];

function Sidebar({ isOpen, onClose }) {
  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-50 flex w-64 flex-col
        border-r border-white/10 bg-[#171A21] p-5
        transition-transform duration-300
        md:sticky md:top-0 md:h-screen md:min-h-screen
        md:translate-x-0 md:shrink-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}
    >
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Court<span className="text-[#F97316]">IQ</span>
          </h1>

          <p className="mt-1 text-xs text-gray-500">
            NBA Analytics Dashboard
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white md:hidden"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex flex-col gap-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition-colors ${
                  isActive
                    ? 'bg-[#F97316]/10 text-[#F97316]'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
