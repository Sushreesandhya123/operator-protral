// components/dashboard/modals/AssignVehicleModal.tsx
'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

interface Vehicle {
  id: string;
  registrationNo: string;
  vehicleType: string;
}

interface Driver {
  id: number;
  fullName: string;
  assignedVehicle: string;
}

interface AssignVehicleModalProps {
  driver: Driver;
  vehicles: Vehicle[];
  onAssign: (driverId: number, vehicleNo: string) => void;
  onClose: () => void;
}

export default function AssignVehicleModal({
  driver,
  vehicles,
  onAssign,
  onClose,
}: AssignVehicleModalProps) {
  const [selectedVehicle, setSelectedVehicle] = useState('');

  const handleAssign = () => {
    if (!selectedVehicle) {
      alert('Please select a vehicle');
      return;
    }
    onAssign(driver.id, selectedVehicle);
    alert('Vehicle assigned successfully!');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
        <div className="bg-purple-600 text-white px-6 py-4 rounded-t-xl flex justify-between items-center">
          <h2 className="text-xl font-bold">Assign Vehicle</h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-3xl font-bold"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <p className="text-gray-700 mb-4">
            Assign a vehicle to <span className="font-bold">{driver.fullName}</span>
          </p>

          <div className="space-y-3">
            <div>
              <p className="text-sm font-semibold text-gray-600">Currently Assigned:</p>
              <p className="text-lg font-bold text-gray-900 mb-4">
                {driver.assignedVehicle}
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Select Vehicle
              </label>
              <select
                value={selectedVehicle}
                onChange={(e) => setSelectedVehicle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Choose a vehicle</option>
                {vehicles.map((v) => (
                  <option key={v.id} value={v.registrationNo}>
                    {v.registrationNo} - {v.vehicleType}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleAssign}
              className="w-full mt-6 px-6 py-3 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 transition-colors"
            >
              Assign Vehicle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}