'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';
import { vehicleService } from '@/service/vehicle.service';
import { operatorService } from '@/service/operator.service';
import { permissionService } from '@/service/permission.service';
import { Plus, Search, X, MapPin, Mail, FileText } from 'lucide-react';

interface Permission {
  id: number;
  name: string;
  description?: string;
}

interface VehicleRequest {
  id: number;
  status: 'pending' | 'approved' | 'rejected';
  requested_permission_ids: number[];
  approved_permission_ids: number[] | null;
  createdAt: string;
  updatedAt: string;
  Fleet: {
    id: number;
    vehicle_number: string;
    chassis_number: string;
    engine_number: string;
  };
  Owner: {
    id: number;
    ownerName: string;
    email: string;
    city: string;
  };
  requested_permissions: Array<{ id: number; name: string }>;
  approved_permissions: Array<{ id: number; name: string }>;
}

type PageType = 'dashboard' | 'drivers';

export default function DashboardPage() {
  const router = useRouter();
  const { user, transporter, isAuthenticated, loading: authLoading, logout } = useAuth();

  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [stats, setStats] = useState({
    totalRequests: 0,
    pendingRequests: 0,
    approvedRequests: 0,
  });

  const [isProfileUpdated, setIsProfileUpdated] = useState(false);
  const [profileChecked, setProfileChecked] = useState(false);

  // Search Modal
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [rcNumber, setRcNumber] = useState('');
  const [searchedVehicle, setSearchedVehicle] = useState<any | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');

  // Permission Modal
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [selectedPermissions, setSelectedPermissions] = useState<number[]>([]);
  const [permissionLoading, setPermissionLoading] = useState(false);
  const [permissionsLoading, setPermissionsLoading] = useState(false);

  // Vehicle Requests
  const [vehicleRequests, setVehicleRequests] = useState<VehicleRequest[]>([]);
  const [requestsLoading, setRequestsLoading] = useState(false);

  // Get operator ID from user.operator_id (based on localStorage data)
  const operatorId = user?.operator_id;

  useEffect(() => {
    console.log('📊 DASHBOARD: Page loaded');
    console.log('🔍 DASHBOARD: Auth status:', {
      isAuthenticated,
      operatorId: operatorId,
      transporterId: transporter?.id,
      userId: user?.id,
      authLoading,
    });

    if (!authLoading && !isAuthenticated) {
      console.log('❌ DASHBOARD: Not authenticated, redirecting to login');
      router.replace('/login');
      return;
    }

    // Check if we have transporter data
    if (!authLoading && isAuthenticated && !operatorId) {
      console.warn('⚠️ DASHBOARD: No operator/transporter ID available');
    }
  }, [authLoading, isAuthenticated, operatorId, router, transporter?.id, user?.id]);

  useEffect(() => {
    const checkProfile = async () => {
      try {
        if (!operatorId) {
          console.warn('⚠️ DASHBOARD: No operator ID available for profile check');
          setProfileChecked(true);
          return;
        }

        console.log('👤 DASHBOARD: Checking profile status for operator:', operatorId);
        const operatorData = await operatorService.getOperator(operatorId);
        console.log('✅ DASHBOARD: Operator data:', operatorData);

        const isComplete = operatorData.isProfileUpdated === true;
        setIsProfileUpdated(isComplete);

        console.log('📊 Profile Status:', isComplete ? '✅ COMPLETE' : '❌ INCOMPLETE');

        if (!isComplete) {
          console.log('⚠️ DASHBOARD: Profile incomplete, showing alert');
        }

        setProfileChecked(true);
      } catch (error: any) {
        console.error('❌ DASHBOARD: Error checking profile:', error);
        setProfileChecked(true);
      }
    };

    if (!authLoading && isAuthenticated) {
      checkProfile();
    }
  }, [authLoading, isAuthenticated, operatorId]);

  useEffect(() => {
    const fetchVehicleRequests = async () => {
      try {
        if (!operatorId) {
          console.log('⚠️ DASHBOARD: No operator ID available for requests');
          return;
        }

        setRequestsLoading(true);
        console.log('📋 DASHBOARD: Fetching vehicle requests for operator:', operatorId);

        const requests = await permissionService.getVehicleRequests(operatorId);
        console.log('✅ DASHBOARD: Vehicle requests fetched:', requests);
        setVehicleRequests(requests);

        // Update stats
        const pendingCount = requests.filter((r: VehicleRequest) => r.status === 'pending').length;
        const approvedCount = requests.filter((r: VehicleRequest) => r.status === 'approved').length;
        
        setStats({
          totalRequests: requests.length,
          pendingRequests: pendingCount,
          approvedRequests: approvedCount,
        });
      } catch (error: any) {
        console.error('❌ DASHBOARD: Error fetching vehicle requests:', error);
        setVehicleRequests([]);
      } finally {
        setRequestsLoading(false);
      }
    };

    if (!authLoading && isAuthenticated && operatorId) {
      fetchVehicleRequests();
    }
  }, [authLoading, isAuthenticated, operatorId]);

  const handleSearchVehicle = async () => {
    if (!rcNumber.trim()) {
      setSearchError('Please enter RC number');
      return;
    }

    setSearchLoading(true);
    setSearchError('');
    try {
      console.log('🔍 DASHBOARD: Searching for vehicle:', rcNumber);
      const vehicle = await vehicleService.searchVehicleByRC(rcNumber);
      console.log('✅ DASHBOARD: Vehicle found:', vehicle);
      setSearchedVehicle(vehicle);
    } catch (err: any) {
      console.error('❌ DASHBOARD: Search error:', err);
      setSearchError(err.message || 'Vehicle not found');
      setSearchedVehicle(null);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleOpenPermissionModal = async () => {
    setShowPermissionModal(true);
    setPermissionsLoading(true);
    setSelectedPermissions([]);
    
    try {
      console.log('📋 DASHBOARD: Opening permission modal');
      console.log('📋 DASHBOARD: Fetching permissions...');
      
      const perms = await permissionService.getPermissions();
      
      console.log('✅ DASHBOARD: Permissions fetched:', perms);
      console.log('✅ DASHBOARD: Total permissions:', perms.length);
      
      if (perms.length === 0) {
        console.warn('⚠️ DASHBOARD: No permissions available');
        toast.error('No permissions available. Please contact support.');
      }
      
      setPermissions(perms);
      setSelectedPermissions([]);
    } catch (err: any) {
      console.error('❌ DASHBOARD: Error fetching permissions:', err);
      toast.error(err.message || 'Failed to load permissions');
      setPermissions([]);
      setShowPermissionModal(false);
    } finally {
      setPermissionsLoading(false);
    }
  };

  const handleSubmitPermissionRequest = async () => {
    // Validation checks
    if (selectedPermissions.length === 0) {
      toast.error('Please select at least one permission');
      return;
    }

    if (!searchedVehicle?.id) {
      toast.error('Vehicle information missing');
      return;
    }

    if (!operatorId) {
      console.error('❌ DASHBOARD: No operator ID available');
      toast.error('User information missing. Please login again.');
      return;
    }

    setPermissionLoading(true);
    try {
      // Send permission IDs (not names)
      console.log('📧 DASHBOARD: Sending permission request', {
        vehicle_id: searchedVehicle.id,
        operator_id: operatorId,
        requested_permission_ids: selectedPermissions,
      });

      await permissionService.sendVehicleRequest({
        vehicle_id: searchedVehicle.id,
        operator_id: operatorId,
        requested_permission_ids: selectedPermissions,
      });

      console.log('✅ DASHBOARD: Permission request sent successfully');
      toast.success('Permission request sent to owner!');

      // Reset and close modals
      setShowPermissionModal(false);
      setShowSearchModal(false);
      setRcNumber('');
      setSearchedVehicle(null);
      setSelectedPermissions([]);
      setPermissions([]);

      // Refresh vehicle requests
      const requests = await permissionService.getVehicleRequests(operatorId);
      setVehicleRequests(requests);
    } catch (err: any) {
      console.error('❌ DASHBOARD: Error sending request:', err);
      toast.error(err.message || 'Failed to send request');
    } finally {
      setPermissionLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      console.log('✅ DASHBOARD: Logout successful');
      router.replace('/login');
    } catch (error) {
      console.error('❌ DASHBOARD: Logout error:', error);
    }
  };

  const togglePermission = (id: number) => {
    if (selectedPermissions.includes(id)) {
      setSelectedPermissions(selectedPermissions.filter((pid) => pid !== id));
    } else {
      setSelectedPermissions([...selectedPermissions, id]);
    }
  };

  const closeSearchModal = () => {
    setShowSearchModal(false);
    setRcNumber('');
    setSearchedVehicle(null);
    setSearchError('');
  };

  if (authLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">GoCarriage</h1>
            </div>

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

            <div className="flex items-center space-x-4">
              <Link
                href=""
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors font-medium"
              >
                Profile
              </Link>

              <div className="text-right hidden md:block border-r border-gray-200 pr-4">
                <p className="text-sm font-medium text-gray-900">
                  {transporter?.companyName || transporter?.ownerName || user?.name || user?.email || 'User'}
                </p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>

              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome, {transporter?.ownerName || transporter?.contactPersonName || user?.name || 'Operator'}! 👋
          </h2>
          <p className="text-gray-600">View your vehicles and request permissions to use new ones</p>
        </div>

        {profileChecked && !isProfileUpdated && (
          <div className="mb-8 bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg shadow-md">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <div className="text-3xl">⚠️</div>
                <div>
                  <h3 className="text-lg font-semibold text-yellow-800">Complete Your Profile</h3>
                  <p className="text-yellow-700 mt-1">
                    Please complete your profile to get started.
                  </p>
                </div>
              </div>
              <Link
                href="/profile"
                className="px-6 py-3 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-colors whitespace-nowrap"
              >
                Complete Now
              </Link>
            </div>
          </div>
        )}

        {profileChecked && isProfileUpdated && (
          <div className="mb-8 bg-green-50 border-l-4 border-green-500 p-6 rounded-lg shadow-md">
            <div className="flex items-center space-x-4">
              <div className="text-3xl">✅</div>
              <div>
                <h3 className="text-lg font-semibold text-green-800">Profile Completed!</h3>
                <p className="text-green-700">Your profile is complete and verified.</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Requests</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalRequests}</p>
              </div>
              <div className="text-4xl">📋</div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending</p>
                <p className="text-3xl font-bold text-gray-900">{stats.pendingRequests}</p>
              </div>
              <div className="text-4xl">⏳</div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Approved</p>
                <p className="text-3xl font-bold text-gray-900">{stats.approvedRequests}</p>
              </div>
              <div className="text-4xl">✅</div>
            </div>
          </div>
        </div>

        <div className="mb-8 flex justify-end">
          <button
            onClick={() => setShowSearchModal(true)}
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            Search Vehicle by RC
          </button>
        </div>

        {/* Vehicle Requests Section */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Vehicle Permission Requests</h3>

          {requestsLoading ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-gray-600">Loading your requests...</p>
            </div>
          ) : vehicleRequests.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <div className="text-6xl mb-4">📋</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">No Permission Requests</h4>
              <p className="text-gray-600 max-w-md mx-auto">
                You haven't requested permissions for any vehicles yet. Search for a vehicle to get started.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                        Vehicle Number
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                        Owner
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                        Requested Permissions
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                        Approved Permissions
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                        Request Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {vehicleRequests.map((request) => (
                      <tr key={request.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-semibold text-gray-900">{request.Fleet.vehicle_number}</div>
                          <div className="text-xs text-gray-500">Chassis: {request.Fleet.chassis_number}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900">{request.Owner.ownerName}</div>
                          <div className="text-xs text-gray-500">{request.Owner.email}</div>
                          <div className="text-xs text-gray-500">{request.Owner.city}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-3 py-1 inline-flex text-xs font-semibold rounded-full ${
                              request.status === 'approved'
                                ? 'bg-green-100 text-green-800'
                                : request.status === 'rejected'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {request.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            {request.requested_permissions.map((perm) => (
                              <div key={perm.id} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded inline-block mr-1 mb-1">
                                {perm.name}
                              </div>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {request.approved_permissions && request.approved_permissions.length > 0 ? (
                            <div className="space-y-1">
                              {request.approved_permissions.map((perm) => (
                                <div key={perm.id} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded inline-block mr-1 mb-1">
                                  {perm.name}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <span className="text-xs text-gray-400 italic">None approved yet</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {new Date(request.createdAt).toLocaleDateString('en-GB')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Search Vehicle Modal */}
      {showSearchModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
            <div className="flex justify-between items-center border-b p-6">
              <h2 className="text-xl font-bold text-gray-900">Search Vehicle</h2>
              <button
                onClick={closeSearchModal}
                className="text-gray-500 hover:text-gray-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <input
                  type="text"
                  value={rcNumber}
                  onChange={(e) => setRcNumber(e.target.value)}
                  placeholder="e.g., DL01AB1234"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                onClick={handleSearchVehicle}
                disabled={searchLoading}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2 transition"
              >
                <Search className="w-4 h-4" />
                {searchLoading ? 'Searching...' : 'Search'}
              </button>

              {searchError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {searchError}
                </div>
              )}

              {searchedVehicle && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
                    <h3 className="font-semibold text-gray-900 mb-4">Vehicle Details</h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                      <div className="bg-white p-3 rounded-lg border border-blue-100">
                        <p className="text-xs text-gray-500 font-semibold uppercase mb-1">Registration</p>
                        <p className="text-sm font-bold text-gray-900">{searchedVehicle.vehicle_number}</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-blue-100">
                        <p className="text-xs text-gray-500 font-semibold uppercase mb-1">Owner</p>
                        <p className="text-sm font-bold text-gray-900 truncate">{searchedVehicle.owner_name}</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-blue-100">
                        <Mail className="w-3 h-3 text-blue-600 mb-1" />
                        <p className="text-xs text-gray-500 font-semibold uppercase mb-1">Email</p>
                        <p className="text-xs font-medium text-gray-700 truncate">{searchedVehicle.owner_email}</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-blue-100">
                        <MapPin className="w-3 h-3 text-blue-600 mb-1" />
                        <p className="text-xs text-gray-500 font-semibold uppercase mb-1">City</p>
                        <p className="text-sm font-medium text-gray-900">{searchedVehicle.owner_city}</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-blue-100">
                        <FileText className="w-3 h-3 text-blue-600 mb-1" />
                        <p className="text-xs text-gray-500 font-semibold uppercase mb-1">Permit</p>
                        <p className="text-xs font-medium text-gray-700">{searchedVehicle.permit_type}</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleOpenPermissionModal}
                    className="w-full px-4 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
                  >
                    Request Permission
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Permission Request Modal */}
      {showPermissionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white flex justify-between items-center border-b p-6 z-10">
              <h2 className="text-xl font-bold text-gray-900">Request Permission</h2>
              <button
                onClick={() => setShowPermissionModal(false)}
                className="text-gray-500 hover:text-gray-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Vehicle & Owner Info */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
                <h3 className="font-semibold text-gray-900 mb-4">Vehicle Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg border border-blue-100">
                    <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Vehicle Number</p>
                    <p className="text-lg font-bold text-gray-900">{searchedVehicle?.vehicle_number}</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-blue-100">
                    <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Owner Name</p>
                    <p className="text-lg font-bold text-gray-900">{searchedVehicle?.owner_name}</p>
                  </div>
                </div>
              </div>

              {/* Permissions Loading */}
              {permissionsLoading ? (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <p className="text-gray-600 mt-4">Loading permissions...</p>
                </div>
              ) : (
                <>
                  {/* Permissions List */}
                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-4">
                      Select Permissions to Request:
                    </p>
                    {permissions.length === 0 ? (
                      <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
                        <p className="text-gray-500 text-sm">⚠️ No permissions available</p>
                        <p className="text-gray-400 text-xs mt-1">Please contact support to enable permissions</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {permissions.map((permission) => (
                          <label
                            key={permission.id}
                            className={`flex items-start gap-3 cursor-pointer p-4 rounded-lg border-2 transition ${
                              selectedPermissions.includes(permission.id)
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-blue-400 hover:bg-blue-50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={selectedPermissions.includes(permission.id)}
                              onChange={() => togglePermission(permission.id)}
                              className="w-5 h-5 text-blue-600 rounded cursor-pointer mt-0.5"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-gray-900">{permission.name}</p>
                              {permission.description && (
                                <p className="text-xs text-gray-500 mt-0.5">{permission.description}</p>
                              )}
                            </div>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-6 border-t">
                    <button
                      onClick={() => setShowPermissionModal(false)}
                      className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSubmitPermissionRequest}
                      disabled={permissionLoading || selectedPermissions.length === 0}
                      className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                      {permissionLoading ? 'Sending Request...' : `Send Request (${selectedPermissions.length})`}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}