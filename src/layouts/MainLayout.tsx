import { Outlet, Link, useLocation } from 'react-router';

function MainLayout() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: 'home' },
    { path: '/recipes', label: 'Recipes', icon: 'menu_book' },
    { path: '/community', label: 'Community', icon: 'groups' },
    { path: '/profile', label: 'Profile', icon: 'person' },
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen pb-32">
      {/* Top App Bar */}
      <header className="w-full sticky top-0 z-40 bg-surface flex justify-between items-center px-5 py-3 shadow-none">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary cursor-pointer">search</span>
          <h1 className="font-headline text-xl tracking-tighter font-bold text-primary">
            The <span className="italic">Hearth</span>
          </h1>
        </div>
        <div className="w-9 h-9 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant/20">
          <img
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZUzjeyMs1vHMy_Q17RThd0qBmAGRyYF_lfDNohv6_Ue0bgxpxlO3UErpQKdkx1cvS8PI59OddabcDgv1fEwWy1k1jumxnCQIdzqxIvBH8Afjty34wKw0W7oVWyOT-T1SUygAq1rhVZL0HNsKAuoRxHNjFKCRZUK6qwxRE0l89d_Y3kZiTILgpfPZHs-y6Kvw9qg-Ifa9kYbGapaF0k06QsuOrXhLu4xNoqlwJdUHESIY2XE1Y8ohUINzIY9RWvabXZexlKLWmYdm1"
            alt="프로필 사진"
          />
        </div>
      </header>
      <div className="bg-surface-container-low h-px w-full" />

      {/* Main Content */}
      <main className="mx-auto px-4 pt-6 space-y-10">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-surface/80 backdrop-blur-md shadow-[0_-10px_40px_rgba(141,85,36,0.06)] rounded-t-[2rem]">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center rounded-full px-4 py-1 active:scale-90 transition-all duration-300 ${
                isActive
                  ? 'bg-surface-container-low text-primary'
                  : 'text-primary-container hover:bg-surface-container-low'
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="text-[11px] font-medium tracking-wide uppercase">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* FAB */}
      <Link
        to="/create"
        className="fixed bottom-24 right-5 bg-primary text-on-primary w-14 h-14 rounded-full shadow-2xl flex items-center justify-center active:scale-95 transition-transform z-50 text-white"
        aria-label="New Creation"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
      </Link>
    </div>
  );
}

export default MainLayout;
