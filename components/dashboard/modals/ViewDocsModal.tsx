// components/dashboard/modals/ViewDocsModal.tsx
'use client';

import { X } from 'lucide-react';

interface Driver {
  id: number;
  fullName: string;
  mobile: string;
  email: string;
  transportType: string;
  vehicleOwner: string;
  vehicleDetails: string;
  aadhaarNo: string;
  aadhaarUrl: string;
  panNo: string;
  panUrl: string;
  address: string;
}

interface ViewDocsModalProps {
  driver: Driver;
  onClose: () => void;
}

export default function ViewDocsModal({ driver, onClose }: ViewDocsModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full my-8">
        <div className="bg-blue-600 text-white px-6 py-4 rounded-t-xl flex justify-between items-center">
          <h2 className="text-2xl font-bold">Driver Documents - {driver.fullName}</h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-3xl font-bold"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="space-y-6">
            {/* Personal Information */}
            <div className="border-b pb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-600">Full Name</p>
                  <p className="text-gray-900">{driver.fullName}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Mobile</p>
                  <p className="text-gray-900">{driver.mobile}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Email</p>
                  <p className="text-gray-900">{driver.email}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Transport Type</p>
                  <p className="text-gray-900">{driver.transportType}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Vehicle Owner</p>
                  <p className="text-gray-900">{driver.vehicleOwner}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Vehicle Details</p>
                  <p className="text-gray-900">{driver.vehicleDetails}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm font-semibold text-gray-600">Address</p>
                  <p className="text-gray-900">{driver.address}</p>
                </div>
              </div>
            </div>

            {/* Documents Section */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Documents</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">Aadhaar Card</p>
                    <p className="text-sm text-gray-600">{driver.aadhaarNo}</p>
                  </div>
                  <a
                    href={driver.aadhaarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                  >
                    View Document
                  </a>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">PAN Card</p>
                    <p className="text-sm text-gray-600">{driver.panNo}</p>
                  </div>
                  <a
                    href={driver.panUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                  >
                    View Document
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}