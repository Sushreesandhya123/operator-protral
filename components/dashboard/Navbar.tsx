// components/dashboard/Navbar.tsx
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

type PageType = 'dashboard' | 'drivers';

interface NavbarProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  userData: {
    name: string;
    email: string;
    companyName: string;
  };
}

export default function Navbar({ currentPage, setCurrentPage, userData }: NavbarProps) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.replace('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-blue-600">GoCarriage</h1>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                currentPage === 'dashboard'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setCurrentPage('drivers')}
              className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                currentPage === 'drivers'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Drivers
            </button>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <Link
              href="/dashboard/profile"
              className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors font-medium"
            >
              Profile
            </Link>

            <div className="text-right hidden md:block border-r border-gray-200 pr-4">
              <p className="text-sm font-medium text-gray-900">{userData.name}</p>
              <p className="text-xs text-gray-500">{userData.email}</p>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}