// components/dashboard/modals/AddDriverModal.tsx
'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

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

interface AddDriverModalProps {
  onClose: () => void;
  onAdd: (driver: Driver) => void;
}

export default function AddDriverModal({ onClose, onAdd }: AddDriverModalProps) {
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    transportType: '',
    vehicleOwner: '',
    vehicleDetails: '',
    aadhaarNo: '',
    panNo: '',
    address: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newDriver: Driver = {
      id: 0,
      ...form,
      licenseUrl: '#',
      aadhaarUrl: '#',
      panUrl: '#',
      insuranceUrl: '#',
      assignedVehicle: 'Not Assigned',
    };
    onAdd(newDriver);
    alert('Driver registered successfully!');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full my-8">
        <div className="bg-green-600 text-white px-6 py-4 rounded-t-xl flex justify-between items-center">
          <h2 className="text-2xl font-bold">Add New Driver</h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-3xl font-bold"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Mobile No. <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Transport Type <span className="text-red-500">*</span>
              </label>
              <select
                name="transportType"
                value={form.transportType}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              >
                <option value="">Select Type</option>
                <option value="Heavy Vehicle">Heavy Vehicle</option>
                <option value="Light Vehicle">Light Vehicle</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Vehicle Owner <span className="text-red-500">*</span>
              </label>
              <select
                name="vehicleOwner"
                value={form.vehicleOwner}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              >
                <option value="">Select Owner</option>
                <option value="Self Owned">Self Owned</option>
                <option value="Company Owned">Company Owned</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Vehicle Details <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="vehicleDetails"
                value={form.vehicleDetails}
                onChange={handleChange}
                placeholder="e.g., Tata LPT 1618"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Aadhaar No. <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="aadhaarNo"
                value={form.aadhaarNo}
                onChange={handleChange}
                placeholder="1234 5678 9012"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                PAN No. <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="panNo"
                value={form.panNo}
                onChange={handleChange}
                placeholder="ABCDE1234F"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Address <span className="text-red-500">*</span>
              </label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              ></textarea>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="submit"
              className="px-12 py-3 bg-green-600 text-white rounded-lg font-bold text-lg hover:bg-green-700 transition-colors"
            >
              Register Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}