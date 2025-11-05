// components/dashboard/DriversContent.tsx
'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import AddDriverModal from './modals/AddDriverModal';
import ViewDocsModal from './modals/ViewDocsModal';
import AssignVehicleModal from './modals/AssignVehicleModal';

interface Driver {
  id: number;
  fullName: string;
  mobile: string;
  email: string;
  transportType: string;
  vehicleOwner: string;
  vehicleDetails: string;
  licenseUrl: string;
  aadhaarNo: string;
  aadhaarUrl: string;
  panNo: string;
  panUrl: string;
  insuranceUrl: string;
  address: string;
  assignedVehicle: string;
}

const initialDrivers: Driver[] = [
  {
    id: 1,
    fullName: 'Rajesh Kumar',
    mobile: '+91 9876543210',
    email: 'rajesh.kumar@example.com',
    transportType: 'Heavy Vehicle',
    vehicleOwner: 'Self Owned',
    vehicleDetails: 'Tata LPT 1618',
    licenseUrl: '#',
    aadhaarNo: '1234 5678 9012',
    aadhaarUrl: '#',
    panNo: 'ABCDE1234F',
    panUrl: '#',
    insuranceUrl: '#',
    address: '123, MG Road, Bangalore, Karnataka - 560001',
    assignedVehicle: 'KA-01-AB-1234',
  },
];

const vehicles = [
  { id: '1', registrationNo: 'KA-01-AB-1234', vehicleType: 'Truck' },
  { id: '2', registrationNo: 'KA-01-CD-5678', vehicleType: 'Bus' },
];

export default function DriversContent() {
  const [drivers, setDrivers] = useState<Driver[]>(initialDrivers);
  const [showAddDriver, setShowAddDriver] = useState(false);
  const [showDriverDocs, setShowDriverDocs] = useState<Driver | null>(null);
  const [showAssignVehicle, setShowAssignVehicle] = useState<Driver | null>(null);

  const handleAddDriver = (newDriver: Driver) => {
    setDrivers([...drivers, { ...newDriver, id: drivers.length + 1 }]);
    setShowAddDriver(false);
  };

  const handleAssignVehicle = (driverId: number, vehicleNo: string) => {
    setDrivers(
      drivers.map((d) =>
        d.id === driverId ? { ...d, assignedVehicle: vehicleNo } : d
      )
    );
    setShowAssignVehicle(null);
  };

  return (
    <>
      {/* Header */}
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Driver Management</h2>
          <p className="text-gray-600">Manage all your registered drivers</p>
        </div>
        <button
          onClick={() => setShowAddDriver(true)}
          className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-lg"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Driver
        </button>
      </div>

      {/* Drivers Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">S.No.</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Mobile</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Email</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Documents</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Vehicle Owner</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Assign Vehicle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {drivers.map((driver, idx) => (
                <tr key={driver.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{idx + 1}</td>
                  <td className="px-6 py-4 whitespace-nowrap font-semibold text-gray-900">{driver.fullName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{driver.mobile}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{driver.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => setShowDriverDocs(driver)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                    >
                      View
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{driver.vehicleOwner}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => setShowAssignVehicle(driver)}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors"
                    >
                      {driver.assignedVehicle === 'Not Assigned' ? 'Assign' : 'Change'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      {showAddDriver && (
        <AddDriverModal
          onClose={() => setShowAddDriver(false)}
          onAdd={handleAddDriver}
        />
      )}

      {showDriverDocs && (
        <ViewDocsModal
          driver={showDriverDocs}
          onClose={() => setShowDriverDocs(null)}
        />
      )}

      {showAssignVehicle && (
        <AssignVehicleModal
          driver={showAssignVehicle}
          vehicles={vehicles}
          onAssign={handleAssignVehicle}
          onClose={() => setShowAssignVehicle(null)}
        />
      )}
    </>
  );
}