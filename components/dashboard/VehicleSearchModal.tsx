'use client';

import { useState } from 'react';
import { X, Search } from 'lucide-react';
import { vehicleService } from '@/service/vehicle.service';

interface VehicleSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectVehicle: (vehicle: any) => void;
}

export default function VehicleSearchModal({
  isOpen,
  onClose,
  onSelectVehicle,
}: VehicleSearchModalProps) {
  const [rcNumber, setRcNumber] = useState('');
  const [vehicleData, setVehicleData] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!rcNumber.trim()) {
      setError('Please enter RC number');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await vehicleService.searchVehicleByRC(rcNumber);
      setVehicleData(data);
    } catch (err: any) {
      setError(err.message || 'Vehicle not found');
      setVehicleData(null);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex justify-between items-center border-b p-6">
          <h2 className="text-xl font-bold text-gray-900">Search Vehicle</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <input
              type="text"
              value={rcNumber}
              onChange={(e) => setRcNumber(e.target.value)}
              placeholder="e.g., KA-01-AB-1234"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={handleSearch}
            disabled={loading}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            {loading ? 'Searching...' : 'Search'}
          </button>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {vehicleData && (
            <div className="border border-gray-200 rounded-lg p-4 space-y-3">
              <h3 className="font-semibold text-gray-900">Vehicle Details</h3>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="text-gray-600">Registration:</span>{' '}
                  <span className="font-medium">{vehicleData.vehicle_number}</span>
                </p>
                <p>
                  <span className="text-gray-600">Owner:</span>{' '}
                  <span className="font-medium">{vehicleData.owner_name}</span>
                </p>
                <p>
                  <span className="text-gray-600">Email:</span>{' '}
                  <span className="font-medium">{vehicleData.owner_email}</span>
                </p>
                <p>
                  <span className="text-gray-600">City:</span>{' '}
                  <span className="font-medium">{vehicleData.owner_city}</span>
                </p>
                <p>
                  <span className="text-gray-600">Permit Type:</span>{' '}
                  <span className="font-medium">{vehicleData.permit_type}</span>
                </p>
              </div>

              <button
                onClick={() => onSelectVehicle(vehicleData)}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
              >
                Request Permission
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}