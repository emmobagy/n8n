'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, MessageSquare, User, Settings, LogOut, Globe, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { AvatarDisplay } from '@/components/avatar/AvatarSVG';
import { useUserStore } from '@/store/useUserStore';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/conversation/scenarios', icon: MessageSquare, label: 'Conversazione' },
  { href: '/avatar', icon: Sparkles, label: 'Tutor' },
  { href: '/profile', icon: User, label: 'Profilo' },
  { href: '/settings', icon: Settings, label: 'Impostazioni' },
];

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const { profile } = useUserStore();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2">
            <Globe className="w-8 h-8 text-primary-600" />
            <span className="text-xl font-bold text-gray-900">LinguaAI</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

              // Tutor link: mostra avatar invece dell'icona
              if (item.href === '/avatar') {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-2 px-3 py-2 rounded-lg transition-colors',
                      isActive
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    )}
                  >
                    <AvatarDisplay
                      avatarId={profile?.avatar_id || undefined}
                      customizedUrl={profile?.avatar_customized_url || undefined}
                      size={28}
                    />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg transition-colors',
                    isActive
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Esci</span>
            </button>
          </div>

          {/* Mobile: mostra avatar utente in alto a destra */}
          <div className="md:hidden flex items-center gap-2">
            <Link href="/avatar">
              <AvatarDisplay
                avatarId={profile?.avatar_id || undefined}
                customizedUrl={profile?.avatar_customized_url || undefined}
                size={36}
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

            if (item.href === '/avatar') {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex flex-col items-center gap-1 px-2 py-2',
                    isActive ? 'text-primary-600' : 'text-gray-600'
                  )}
                >
                  <AvatarDisplay
                    avatarId={profile?.avatar_id || undefined}
                    customizedUrl={profile?.avatar_customized_url || undefined}
                    size={24}
                  />
                  <span className="text-xs">{item.label}</span>
                </Link>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-1 px-2 py-2',
                  isActive ? 'text-primary-600' : 'text-gray-600'
                )}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
