// components/dashboard/DashboardContent.tsx
'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import Link from 'next/link';

interface Vehicle {
  id: string;
  registrationNo: string;
  vehicleType: string;
  fitnessValidTill: string;
  pollutionValidTill: string;
  insuranceValidTill: string;
}

interface Stats {
  totalVehicles: number;
  activeDocs: number;
  expiringSoon: number;
}

interface DashboardContentProps {
  userData: {
    name: string;
    email: string;
    companyName: string;
  };
  vehicles: Vehicle[];
  stats: Stats;
}

export default function DashboardContent({
  userData,
  vehicles,
  stats,
}: DashboardContentProps) {
  const [showRcSearch, setShowRcSearch] = useState(false);
  const [rcNumber, setRcNumber] = useState('');

  const handleRcSearch = () => {
    if (!rcNumber.trim()) {
      alert('Please enter RC number');
      return;
    }
    alert(`Searching for RC: ${rcNumber}`);
  };

  return (
    <>
      {/* Welcome Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome, {userData.name}! 👋
        </h2>
        <p className="text-gray-600">Manage your vehicles and track document expiry dates</p>
      </div>

      {/* Profile Status Alert */}
      <div className="mb-8 bg-green-50 border-l-4 border-green-500 p-6 rounded-lg shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-3xl">✅</div>
            <div>
              <h3 className="text-lg font-semibold text-green-800">Profile Verified</h3>
              <p className="text-green-700">Your operator profile is complete and verified.</p>
            </div>
          </div>
          <Link
            href="/dashboard/vehicle"
            className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors whitespace-nowrap"
          >
            + Add Vehicle
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Vehicles</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalVehicles}</p>
            </div>
            <div className="text-4xl">🚚</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Active Docs</p>
              <p className="text-3xl font-bold text-gray-900">{stats.activeDocs}</p>
            </div>
            <div className="text-4xl">✅</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Expiring Soon</p>
              <p className="text-3xl font-bold text-gray-900">{stats.expiringSoon}</p>
            </div>
            <div className="text-4xl">⚠️</div>
          </div>
        </div>
      </div>

      {/* Add Vehicle RC Button */}
      <div className="mb-8 flex justify-end">
        <div className="relative">
          <button
            onClick={() => setShowRcSearch(!showRcSearch)}
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Vehicle RC
          </button>

          {showRcSearch && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-10">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Enter RC Number</h3>
              <input
                type="text"
                value={rcNumber}
                onChange={(e) => setRcNumber(e.target.value)}
                placeholder="e.g., KA-01-AB-1234"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
              />
              <button
                onClick={handleRcSearch}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Search
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Vehicles Section */}
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Vehicles</h3>

        {vehicles.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <svg className="mx-auto h-32 w-32 text-gray-400 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
            </svg>
            <h4 className="text-2xl font-bold text-gray-800 mb-3">No Vehicles Added</h4>
            <p className="text-gray-600">Start by adding your first vehicle to manage documents</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Registration</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Type</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Fitness Expiry</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Pollution Expiry</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Insurance Expiry</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {vehicles.map((vehicle) => (
                    <tr key={vehicle.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap font-semibold text-gray-900">
                        {vehicle.registrationNo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-3 py-1 inline-flex text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                          {vehicle.vehicleType}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {vehicle.fitnessValidTill}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {vehicle.pollutionValidTill}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {vehicle.insuranceValidTill}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <Link
                          href={`/dashboard/vehicle/${vehicle.id}`}
                          className="text-blue-600 hover:text-blue-900 font-semibold"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </>
  );
}