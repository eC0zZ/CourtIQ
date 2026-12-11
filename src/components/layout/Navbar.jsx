
import { Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/': 'Dashboard',
  '/players': 'Players',
  '/compare': 'Compare Players',
  '/favorites': 'Favorites'
};

function Navbar({ onMenuClick }) {
  const location = useLocation();

  const currentTitle = location.pathname.startsWith('/players/')
    ? 'Player Details'
    : pageTitles[location.pathname] || 'CourtIQ';

  return (
    <header className="flex items-center gap-4 border-b border-white/10 bg-[#171A21] px-4 py-4 sm:px-5 md:px-8">
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open menu"
        className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/5 hover:text-white md:hidden"
      >
        <Menu size={22} />
      </button>

      <div>
        <h2 className="text-lg font-semibold sm:text-xl">
          {currentTitle}
        </h2>

        <p className="hidden text-sm text-gray-500 sm:block">
          NBA Statistics & Analytics
        </p>
      </div>
    </header>
  );
}

export default Navbar;
