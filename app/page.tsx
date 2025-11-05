'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from "@/context/AuthContext";

export default function HomePage() {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Only redirect if not loading AND user is authenticated
    if (!loading && isAuthenticated && user) {
      router.push('/dashboard');
    }
  }, [user, loading, isAuthenticated, router]);

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // If authenticated but still showing home page, don't render the home content
  if (isAuthenticated && user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  // Only show the home page content if user is not authenticated
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900">
      {/* Hero Section */}
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl mx-auto text-center">
          {/* Logo & Brand */}
          <div className="mb-12">
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-4">
              GoCarriage
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 gap-2 mb-8">
              Your Complete Transport Management Solution
            </p>
            <h3 className="text-xl md:text-4xl font-bold text-white mb-4">Vehicle Owner Portal</h3>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/login"
              className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl"
            >
              Login to Your Account
            </Link>
            <Link
              href="/register"
              className="w-full sm:w-auto px-8 py-4 bg-blue-500 text-white rounded-lg font-semibold text-lg hover:bg-blue-400 transition-all shadow-xl hover:shadow-2xl border-2 border-white/20"
            >
              Register Now
            </Link>
          </div>

          {/* Trust Badge */}
          <div className="mt-12 text-blue-100">
            <p className="text-sm">Trusted by thousands of transport businesses across India</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 w-full py-6 text-center text-blue-200">
        <p className="text-sm">© 2025 GoCarriage. All rights reserved.</p>
      </div>
    </div>
  );
}