'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';
import { operatorService } from '@/service/operator.service';

export default function OperatorProfilePage() {
  const router = useRouter();
  const { operator, isAuthenticated, loading: authLoading, updateProfile } = useAuth();
  
  const [formData, setFormData] = useState({
    operatorName: '',
    email: '',
    companyName: '',
    contactPersonName: '',
    contactPersonEmail: '',
    contactPersonPhone: '',
    address: '',
    postalCode: '',
    city: '',
    panNumber: '',
    aadhaarNumber: '',
    gstNumber: '',
    drivingLicenceNumber: '',
    ifscCode: '',
    bankName: '',
    accountNumber: '',
    branchAddress: '',
  });

  const [documents, setDocuments] = useState({
    panUpload: null as File | null,
    aadhaarUpload: null as File | null,
    gstUpload: null as File | null,
    drivingLicenceUpload: null as File | null,
  });

  const [documentUrls, setDocumentUrls] = useState({
    panUpload: '',
    aadhaarUpload: '',
    gstCertificateUpload: '',
    drivingLicenceUpload: '',
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [profileStatus, setProfileStatus] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    personal: true,
    contact: true,
    address: true,
    documents: true,
    bank: true,
  });

  // ✅ Auto-fetch latest operator profile on page load
  useEffect(() => {
    if (authLoading) return;

    if (!isAuthenticated) {
      router.replace('/login');
      return;
    }

    const fetchLatestProfile = async () => {
      try {
        if (!operator?.id) {
          console.log('⚠️ OPERATOR PROFILE: No operator ID available');
          setLoading(false);
          return;
        }

        console.log('👤 OPERATOR PROFILE: Fetching latest profile from API for operator:', operator.id);
        const latestOperator = await operatorService.getOperatorProfile(operator.id);
        console.log('✅ OPERATOR PROFILE: Latest operator fetched:', latestOperator);

        // ✅ Update form with latest data
        setFormData({
          operatorName: latestOperator.ownerName || '',
          email: latestOperator.email || '',
          companyName: latestOperator.companyName || '',
          contactPersonName: latestOperator.contactPersonName || '',
          contactPersonEmail: latestOperator.contactPersonEmail || '',
          contactPersonPhone: latestOperator.contactPersonPhone || '',
          address: latestOperator.address || '',
          postalCode: latestOperator.postalCode || '',
          city: latestOperator.city || '',
          panNumber: latestOperator.panNumber || '',
          aadhaarNumber: latestOperator.aadhaarNumber || '',
          gstNumber: latestOperator.gstNumber || '',
          drivingLicenceNumber: latestOperator.drivingLicenceNumber || '',
          ifscCode: latestOperator.ifscCode || '',
          bankName: latestOperator.bankName || '',
          accountNumber: latestOperator.accountNumber || '',
          branchAddress: latestOperator.branchAddress || '',
        });

        // ✅ Store document URLs
        setDocumentUrls({
          panUpload: latestOperator.panUpload || '',
          aadhaarUpload: latestOperator.aadhaarUpload || '',
          gstCertificateUpload: latestOperator.gstCertificateUpload || '',
          drivingLicenceUpload: latestOperator.drivingLicenceUpload || '',
        });

        // ✅ Update profile status
        const isComplete = operatorService.isProfileComplete(latestOperator);
        setProfileStatus(isComplete);
      } catch (error: any) {
        console.error('❌ OPERATOR PROFILE: Error fetching profile:', error);
        toast.error(error.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchLatestProfile();
  }, [authLoading, isAuthenticated, operator?.id, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ File change handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, files } = e.target;
  
  console.log(`\n📁 FILE INPUT CHANGED: ${name}`);
  console.log(`   Files array length: ${files?.length || 0}`);
  
  if (!files || files.length === 0) {
    console.log(`   ❌ No files selected`);
    setDocuments(prev => ({
      ...prev,
      [name]: null,
    }));
    return;
  }
  
  const file = files[0];
  
  // ✅ Validate file type
  const validMimeTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
  if (!validMimeTypes.includes(file.type)) {
    toast.error(`❌ Invalid file type for ${name}. Allowed: PDF, JPG, JPEG, PNG`);
    e.target.value = ''; // Clear input
    setDocuments(prev => ({
      ...prev,
      [name]: null,
    }));
    return;
  }
  
  // ✅ Validate file size (5MB max)
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    toast.error(`❌ File size exceeds 5MB limit for ${name}`);
    e.target.value = ''; // Clear input
    setDocuments(prev => ({
      ...prev,
      [name]: null,
    }));
    return;
  }
  
  console.log(`   ✅ File Details:`);
  console.log(`      Name: ${file.name}`);
  console.log(`      Type: ${file.type}`);
  console.log(`      Size: ${(file.size / 1024).toFixed(2)} KB`);
  console.log(`      Instance: ${file instanceof File ? '✅ File Object' : '❌ Not a File'}`);
  
  // ✅ CRITICAL: Store actual File object (not reference, but the object itself)
  setDocuments(prev => {
    const updated = {
      ...prev,
      [name]: file, // Store the actual File object
    };
    console.log(`   ✅ Stored in state:`, updated[name as keyof typeof updated]);
    return updated;
  });
};

  const validateForm = (): boolean => {
    const required = [
      { field: 'operatorName', message: 'Operator name is required' },
      { field: 'email', message: 'Email is required' },
      { field: 'contactPersonName', message: 'Contact person name is required' },
      { field: 'contactPersonPhone', message: 'Contact person phone is required' },
      { field: 'address', message: 'Address is required' },
      { field: 'postalCode', message: 'Pin code is required' },
      { field: 'city', message: 'City is required' },
      { field: 'panNumber', message: 'PAN number is required' },
      { field: 'aadhaarNumber', message: 'Aadhar number is required' },
      { field: 'ifscCode', message: 'IFSC code is required' },
      { field: 'bankName', message: 'Bank name is required' },
      { field: 'accountNumber', message: 'Account number is required' },
      { field: 'branchAddress', message: 'Branch address is required' },
    ];

    for (const { field, message } of required) {
      if (!formData[field as keyof typeof formData]?.toString().trim()) {
        toast.error(message);
        return false;
      }
    }

    return true;
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!validateForm()) return;

  setSubmitting(true);

  try {
    if (!operator?.id) {
      toast.error('Operator profile not found. Please login again.');
      setSubmitting(false);
      return;
    }

    const payload = {
      ownerName: formData.operatorName,
      email: formData.email,
      companyName: formData.companyName,
      contactPersonName: formData.contactPersonName,
      contactPersonEmail: formData.contactPersonEmail,
      contactPersonPhone: formData.contactPersonPhone,
      address: formData.address,
      postalCode: formData.postalCode,
      city: formData.city,
      panNumber: formData.panNumber,
      aadhaarNumber: formData.aadhaarNumber,
      gstNumber: formData.gstNumber,
      drivingLicenceNumber: formData.drivingLicenceNumber,
      ifscCode: formData.ifscCode,
      bankName: formData.bankName,
      accountNumber: formData.accountNumber,
      branchAddress: formData.branchAddress,
    };

    const hasValidFiles =
      documents.panUpload instanceof File ||
      documents.aadhaarUpload instanceof File ||
      documents.gstUpload instanceof File ||
      documents.drivingLicenceUpload instanceof File;

    let updatedOperator;

    if (hasValidFiles) {
      const formDataToSend = new FormData();

      // 🧩 Append all text fields EXCEPT file-related keys
      Object.entries(payload).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          formDataToSend.append(key, String(value));
        }
      });

      // ✅ Append only actual files if present
      if (documents.panUpload instanceof File) {
        formDataToSend.append('panUpload', documents.panUpload);
      }

      if (documents.aadhaarUpload instanceof File) {
        formDataToSend.append('aadhaarUpload', documents.aadhaarUpload);
      }

      if (documents.gstUpload instanceof File) {
        formDataToSend.append('gstCertificateUpload', documents.gstUpload);
      }

      if (documents.drivingLicenceUpload instanceof File) {
        formDataToSend.append('drivingLicenceUpload', documents.drivingLicenceUpload);
      }

      // 🔍 Debug log: verify what's being sent
      console.log('\n📤 FormData being sent:');
      for (const [key, value] of formDataToSend.entries()) {
        if (value instanceof File) {
          console.log(`  ✅ ${key}: [File] ${value.name} (${(value.size / 1024).toFixed(2)} KB)`);
        } else {
          console.log(`  📝 ${key}: ${value}`);
        }
      }


      
      // 🔥 Call API with multipart/form-data
      updatedOperator = await operatorService.updateOperatorProfileWithFiles(
        operator.id,
        formDataToSend
      );

      // ✅ Safely extract file URLs from response
      const panUploadUrl =
        typeof updatedOperator?.panUpload === 'string' ? updatedOperator.panUpload : '';
      const aadhaarUploadUrl =
        typeof updatedOperator?.aadhaarUpload === 'string' ? updatedOperator.aadhaarUpload : '';
      const gstUrl =
        typeof updatedOperator?.gstCertificateUpload === 'string'
          ? updatedOperator.gstCertificateUpload
          : '';
      const drivingLicenceUrl =
        typeof updatedOperator?.drivingLicenceUpload === 'string'
          ? updatedOperator.drivingLicenceUpload
          : '';

      setDocumentUrls({
        panUpload: panUploadUrl,
        aadhaarUpload: aadhaarUploadUrl,
        gstCertificateUpload: gstUrl,
        drivingLicenceUpload: drivingLicenceUrl,
      });

      // Clear local file state
      setDocuments({
        panUpload: null,
        aadhaarUpload: null,
        gstUpload: null,
        drivingLicenceUpload: null,
      });
    } else {
      // No files → send as JSON payload
      console.log('\n📤 No files to upload, sending JSON payload');
      updatedOperator = await operatorService.updateOperatorProfile(operator.id, payload);
    }

    // ✅ Update UI state
    const isComplete = operatorService.isProfileComplete(updatedOperator);
    setProfileStatus(isComplete);

    toast.success('Profile updated successfully!');
    setTimeout(() => router.push('/dashboard'), 1500);
  } catch (error: any) {
    console.error('❌ ERROR:', error);
    toast.error(error.message || 'Failed to update profile');
  } finally {
    setSubmitting(false);
  }
};




  const handleSaveLater = () => {
    router.push('/dashboard');
  };

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const SectionHeader = ({ title, icon, section }: { title: string; icon: string; section: keyof typeof expandedSections }) => (
    <button
      type="button"
      onClick={() => toggleSection(section)}
      className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-150 rounded-lg border border-purple-200 transition-colors mb-4"
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <h3 className="text-lg font-bold text-purple-900">{title}</h3>
      </div>
      <span className="text-xl text-purple-600">
        {expandedSections[section] ? '−' : '+'}
      </span>
    </button>
  );

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="text-2xl font-bold text-purple-600">
              GoCarriage
            </Link>
            <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 font-medium">
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20">
        <div className="bg-white rounded-xl shadow-md p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Update Operator Profile</h1>
            <p className="text-gray-600">Complete all fields to unlock fleet management features</p>
          </div>

          {/* Profile Status Alert */}
          <div className="mb-8">
            {profileStatus ? (
              <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">✅</span>
                  <div>
                    <p className="font-semibold text-green-800">Profile Completed</p>
                    <p className="text-sm text-green-700">Your profile is complete and verified!</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⚠️</span>
                  <div>
                    <p className="font-semibold text-yellow-800">Profile Incomplete</p>
                    <p className="text-sm text-yellow-700">Fill all required fields to complete your profile</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information Section */}
            <div>
              <SectionHeader title="Personal Information" icon="👤" section="personal" />
              {expandedSections.personal && (
                <div className="bg-gray-50 p-6 rounded-lg space-y-6 mb-6 border border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Operator Name *</label>
                      <input
                        type="text"
                        name="operatorName"
                        value={formData.operatorName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter operator name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter email"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name (Optional)</label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter company name"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Contact Person Section */}
            <div>
              <SectionHeader title="Contact Person" icon="📞" section="contact" />
              {expandedSections.contact && (
                <div className="bg-gray-50 p-6 rounded-lg space-y-6 mb-6 border border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Person Name *</label>
                      <input
                        type="text"
                        name="contactPersonName"
                        value={formData.contactPersonName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter contact person name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Phone *</label>
                      <input
                        type="tel"
                        name="contactPersonPhone"
                        value={formData.contactPersonPhone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter phone number"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Email (Optional)</label>
                      <input
                        type="email"
                        name="contactPersonEmail"
                        value={formData.contactPersonEmail}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter contact email"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Address Information Section */}
            <div>
              <SectionHeader title="Address Information" icon="📍" section="address" />
              {expandedSections.address && (
                <div className="bg-gray-50 p-6 rounded-lg space-y-6 mb-6 border border-gray-200">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Address *</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Enter address"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Pin Code *</label>
                      <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter 6-digit pin code"
                        maxLength={6}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">City *</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter city"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Government Documents Section */}
          {/* Government Documents Section */}
<div>
  <SectionHeader title="Government Documents" icon="🆔" section="documents" />
  {expandedSections.documents && (
    <div className="bg-gray-50 p-6 rounded-lg space-y-6 mb-6 border border-gray-200">
      
      {/* PAN Upload */}
      <div className="border-2 border-dashed border-purple-300 p-6 rounded-lg bg-purple-50">
        <div className="flex justify-between items-center mb-3">
          <label className="block text-sm font-semibold text-gray-700">PAN Number *</label>
          {documentUrls.panUpload && typeof documentUrls.panUpload === 'string' && documentUrls.panUpload.trim() ? (
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">✓ Uploaded</span>
          ) : null}
        </div>
        
        <input
          type="text"
          name="panNumber"
          value={formData.panNumber}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 mb-3"
          placeholder="Enter PAN number"
          required
        />
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Document *</label>
          <input
            type="file"
            name="panUpload"
            onChange={handleFileChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            accept=".pdf,.jpg,.jpeg,.png"
          />
          
          {/* Show selected file from state */}
          {documents.panUpload && documents.panUpload instanceof File && (
            <p className="text-sm text-green-600 mt-2">✓ Selected: {documents.panUpload.name}</p>
          )}
          
          {/* Show uploaded file from backend */}
          {!documents.panUpload && documentUrls.panUpload && typeof documentUrls.panUpload === 'string' && documentUrls.panUpload.trim() && (
            <div className="text-sm text-blue-600 mt-2">
              <p>✓ Uploaded: <span className="font-semibold">{documentUrls.panUpload.split('/').pop()}</span></p>
              <a 
                href={documentUrls.panUpload} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-500 underline hover:text-blue-700"
              >
                View File
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Aadhar Upload */}
      <div className="border-2 border-dashed border-purple-300 p-6 rounded-lg bg-purple-50">
        <div className="flex justify-between items-center mb-3">
          <label className="block text-sm font-semibold text-gray-700">Aadhar Number *</label>
          {documentUrls.aadhaarUpload && typeof documentUrls.aadhaarUpload === 'string' && documentUrls.aadhaarUpload.trim() ? (
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">✓ Uploaded</span>
          ) : null}
        </div>
        
        <input
          type="text"
          name="aadhaarNumber"
          value={formData.aadhaarNumber}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 mb-3"
          placeholder="Enter Aadhar number"
          required
        />
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Document *</label>
          <input
            type="file"
            name="aadhaarUpload"
            onChange={handleFileChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            accept=".pdf,.jpg,.jpeg,.png"
          />
          
          {/* Show selected file from state */}
          {documents.aadhaarUpload && documents.aadhaarUpload instanceof File && (
            <p className="text-sm text-green-600 mt-2">✓ Selected: {documents.aadhaarUpload.name}</p>
          )}
          
          {/* Show uploaded file from backend */}
          {!documents.aadhaarUpload && documentUrls.aadhaarUpload && typeof documentUrls.aadhaarUpload === 'string' && documentUrls.aadhaarUpload.trim() && (
            <div className="text-sm text-blue-600 mt-2">
              <p>✓ Uploaded: <span className="font-semibold">{documentUrls.aadhaarUpload.split('/').pop()}</span></p>
              <a 
                href={documentUrls.aadhaarUpload} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-500 underline hover:text-blue-700"
              >
                View File
              </a>
            </div>
          )}
        </div>
      </div>

      {/* GST Certificate (Optional) */}
      <div className="border-2 border-dashed border-gray-300 p-6 rounded-lg bg-gray-100 opacity-75">
        <div className="flex justify-between items-center mb-3">
          <label className="block text-sm font-semibold text-gray-700">GST Certificate (Optional)</label>
          {documentUrls.gstCertificateUpload && typeof documentUrls.gstCertificateUpload === 'string' && documentUrls.gstCertificateUpload.trim() ? (
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">✓ Uploaded</span>
          ) : null}
        </div>
        
        <input
          type="text"
          name="gstNumber"
          value={formData.gstNumber}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 mb-3"
          placeholder="Enter GST number"
        />
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Document</label>
          <input
            type="file"
            name="gstUpload"
            onChange={handleFileChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            accept=".pdf,.jpg,.jpeg,.png"
          />
          
          {/* Show selected file from state */}
          {documents.gstUpload && documents.gstUpload instanceof File && (
            <p className="text-sm text-green-600 mt-2">✓ Selected: {documents.gstUpload.name}</p>
          )}
          
          {/* Show uploaded file from backend */}
          {!documents.gstUpload && documentUrls.gstCertificateUpload && typeof documentUrls.gstCertificateUpload === 'string' && documentUrls.gstCertificateUpload.trim() && (
            <div className="text-sm text-blue-600 mt-2">
              <p>✓ Uploaded: <span className="font-semibold">{documentUrls.gstCertificateUpload.split('/').pop()}</span></p>
              <a 
                href={documentUrls.gstCertificateUpload} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-500 underline hover:text-blue-700"
              >
                View File
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Driving Licence (Optional) */}
      <div className="border-2 border-dashed border-gray-300 p-6 rounded-lg bg-gray-100 opacity-75">
        <div className="flex justify-between items-center mb-3">
          <label className="block text-sm font-semibold text-gray-700">Driving Licence (Optional)</label>
          {documentUrls.drivingLicenceUpload && typeof documentUrls.drivingLicenceUpload === 'string' && documentUrls.drivingLicenceUpload.trim() ? (
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">✓ Uploaded</span>
          ) : null}
        </div>
        
        <input
          type="text"
          name="drivingLicenceNumber"
          value={formData.drivingLicenceNumber}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 mb-3"
          placeholder="Enter driving licence number"
        />
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Document</label>
          <input
            type="file"
            name="drivingLicenceUpload"
            onChange={handleFileChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            accept=".pdf,.jpg,.jpeg,.png"
          />
          
          {/* Show selected file from state */}
          {documents.drivingLicenceUpload && documents.drivingLicenceUpload instanceof File && (
            <p className="text-sm text-green-600 mt-2">✓ Selected: {documents.drivingLicenceUpload.name}</p>
          )}
          
          {/* Show uploaded file from backend */}
          {!documents.drivingLicenceUpload && documentUrls.drivingLicenceUpload && typeof documentUrls.drivingLicenceUpload === 'string' && documentUrls.drivingLicenceUpload.trim() && (
            <div className="text-sm text-blue-600 mt-2">
              <p>✓ Uploaded: <span className="font-semibold">{documentUrls.drivingLicenceUpload.split('/').pop()}</span></p>
              <a 
                href={documentUrls.drivingLicenceUpload} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-500 underline hover:text-blue-700"
              >
                View File
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  )}
</div>

            {/* Bank Details Section */}
            <div>
              <SectionHeader title="Bank Details" icon="🏦" section="bank" />
              {expandedSections.bank && (
                <div className="bg-gray-50 p-6 rounded-lg space-y-6 mb-6 border border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">IFSC Code *</label>
                      <input
                        type="text"
                        name="ifscCode"
                        value={formData.ifscCode}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter IFSC code"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Bank Name *</label>
                      <input
                        type="text"
                        name="bankName"
                        value={formData.bankName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter bank name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Account Number *</label>
                      <input
                        type="text"
                        name="accountNumber"
                        value={formData.accountNumber}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter account number"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Branch Address *</label>
                      <input
                        type="text"
                        name="branchAddress"
                        value={formData.branchAddress}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter branch address"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6 border-t-2">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {submitting ? 'Saving...' : 'Save & Continue to Dashboard'}
              </button>
              <button
                type="button"
                onClick={handleSaveLater}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Complete Later
              </button>
            </div>

            {/* Info Box */}
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="text-sm text-purple-800">
                <strong>Note:</strong> Fields marked with * are required to complete your profile. Documents for PAN and Aadhar are mandatory. Optional documents (GST, Driving Licence) can be added later.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}