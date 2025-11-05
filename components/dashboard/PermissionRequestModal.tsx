'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { permissionService } from '@/service/permission.service';

interface Permission {
  id: number;
  name: string;
  description: string;
}

interface PermissionRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicleData: any;
  operatorId: number | string;
}

export default function PermissionRequestModal({
  isOpen,
  onClose,
  vehicleData,
  operatorId,
}: PermissionRequestModalProps) {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [selectedPermissions, setSelectedPermissions] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchPermissions();
    }
  }, [isOpen]);

  const fetchPermissions = async () => {
    try {
      const data = await permissionService.getPermissions();
      setPermissions(data);
      setSelectedPermissions(data.map((p: Permission) => p.id));
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleTogglePermission = (permissionId: number) => {
    setSelectedPermissions((prev) =>
      prev.includes(permissionId)
        ? prev.filter((id) => id !== permissionId)
        : [...prev, permissionId]
    );
  };

  const handleSubmit = async () => {
    if (selectedPermissions.length === 0) {
      setError('Please select at least one permission');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await permissionService.sendVehicleRequest({
        vehicle_id: vehicleData.id,
        operator_id: operatorId,
        requested_permission_ids: selectedPermissions,
      });

      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
      }, 2000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex justify-between items-center border-b p-6">
          <h2 className="text-xl font-bold text-gray-900">Request Permissions</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-96 overflow-y-auto">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-600">Vehicle</p>
            <p className="font-semibold text-gray-900">
              {vehicleData.vehicle_number}
            </p>
            <p className="text-sm text-gray-600 mt-1">Owner</p>
            <p className="font-semibold text-gray-900">{vehicleData.owner_name}</p>
          </div>

          {success ? (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
              <p className="text-green-700 font-semibold">
                ✅ Request sent successfully!
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                <p className="text-sm font-semibold text-gray-900">
                  Select Permissions:
                </p>
                {permissions.map((permission) => (
                  <label
                    key={permission.id}
                    className="flex items-start gap-3 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedPermissions.includes(permission.id)}
                      onChange={() => handleTogglePermission(permission.id)}
                      className="mt-1 w-4 h-4 text-blue-600 rounded"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {permission.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {permission.description}
                      </p>
                    </div>
                  </label>
                ))}
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? 'Sending...' : 'Send Request'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}