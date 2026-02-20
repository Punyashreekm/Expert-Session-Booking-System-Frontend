import { Link, NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function Navbar() {
  const base = 'text-sm font-medium px-3 py-2 rounded-md';

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold text-sky-800">
          ExpertConnect
        </Link>
        <nav className="flex gap-2">
          <NavLink to="/" className={({ isActive }) => cn(base, isActive ? 'bg-sky-100 text-sky-900' : 'text-slate-600')}>
            Experts
          </NavLink>
          <NavLink
            to="/my-bookings"
            className={({ isActive }) => cn(base, isActive ? 'bg-sky-100 text-sky-900' : 'text-slate-600')}
          >
            My Bookings
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
