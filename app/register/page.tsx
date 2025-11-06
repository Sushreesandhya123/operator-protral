'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, Eye, EyeOff, ArrowLeft, User, Building2, Truck, ArrowRight } from 'lucide-react';
import { Spin } from 'antd';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';

interface FormDataType {
  name: string;
  contactPersonName?: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export default function RegisterPage() {
  const [accountType, setAccountType] = useState<'individual' | 'company' | 'transporter' | null>(null);
  const router = useRouter();
  const { register: registerUser, isAuthenticated, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, authLoading, router]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Type Selection Screen
  if (!accountType) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-blue-600 mb-4">GoCarriage</h1>
          <p className="text-xl text-blue-700 mb-2">Select Your Account Type</p>
          <p className="text-gray-600">Choose the account that best suits your needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Individual Card */}
          <div className="group bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl hover:scale-105 transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-purple-300">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-purple-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:from-purple-200 group-hover:to-purple-100 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                <User size={48} className="text-purple-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Individual</h2>
              <p className="text-gray-600 text-base mb-8">For individual vehicle owners looking to manage and track their vehicles efficiently</p>
              <button
                onClick={() => setAccountType('individual')}
                className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg group/btn"
              >
                Select Account
                <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Company Card */}
          <div className="group bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl hover:scale-105 transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-blue-300">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:from-blue-200 group-hover:to-blue-100 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                <Building2 size={48} className="text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Company</h2>
              <p className="text-gray-600 text-base mb-8">For transport companies managing multiple vehicles and operations seamlessly</p>
              <button
                onClick={() => setAccountType('company')}
                className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg group/btn"
              >
                Select Account
                <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Transporter Card */}
          <div className="group bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl hover:scale-105 transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-orange-300">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-orange-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:from-orange-200 group-hover:to-orange-100 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                <Truck size={48} className="text-orange-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Transporter</h2>
              <p className="text-gray-600 text-base mb-8">For transport operators optimizing routes and improving delivery efficiency</p>
              <button
                onClick={() => setAccountType('transporter')}
                className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg group/btn"
              >
                Select Account
                <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-gray-700 text-lg">
            Already have an account?{' '}
            <Link href="/login" className="text-blue-600 font-bold hover:text-blue-700 hover:underline transition-colors">
              Login Here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

  // Registration Form based on type
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setAccountType(null)}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold mb-8"
        >
          <ArrowLeft size={20} />
          Back to Type Selection
        </button>

        {accountType === 'individual' && <IndividualForm registerUser={registerUser} router={router} />}
        {accountType === 'company' && <CompanyForm registerUser={registerUser} router={router} />}
        {accountType === 'transporter' && <TransporterForm registerUser={registerUser} router={router} />}
      </div>
    </div>
  );
}

// Individual Registration Form
function IndividualForm({ registerUser, router }: any) {
  const [formData, setFormData] = useState<FormDataType>({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [emailVerified, setEmailVerified] = useState(false);
  const [mobileVerified, setMobileVerified] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    if (!emailVerified) {
      toast.error('Please verify your email');
      return;
    }
    if (!mobileVerified) {
      toast.error('Please verify your mobile number');
      return;
    }
    if (!formData.name.trim()) {
      toast.error('Please enter your full name');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters!');
      return;
    }

    setLoading(true);
    try {
      console.log('📡 REGISTER PAGE: Calling registerUser for Individual');
      await registerUser({
        name: formData.name,
        ownerName: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        type: 'individual',
      });

      console.log('✅ REGISTER PAGE: Registration successful');
      toast.success('🎉 Registration successful! Redirecting to login...');

      setTimeout(() => {
        router.replace('/login');
      }, 1500);
    } catch (error: any) {
      console.error('❌ REGISTER PAGE: Error:', error);
      const errorMessage = error.message || 'Registration failed. Please try again.';

      if (errorMessage.toLowerCase().includes('email')) {
        toast.error('❌ Email already exists! Please use a different email.');
      } else if (errorMessage.toLowerCase().includes('phone')) {
        toast.error('❌ Phone number already exists! Please use a different phone.');
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Spin spinning={loading} delay={300}>
      <div className="bg-white rounded-3xl shadow-2xl p-12">
        <div className="mb-8 pb-8 border-b-2 border-blue-100">
          <p className="text-gray-600 text-center">Registering as:</p>
          <p className="text-4xl font-bold text-purple-600 text-center mt-2 flex items-center justify-center gap-3">
            <User size={40} />
            Individual
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-lg font-semibold text-gray-800 mb-3">Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-6 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="Enter your full name"
            />
          </div>

          <EmailField
            email={formData.email}
            onChange={handleChange}
            verified={emailVerified}
            setVerified={setEmailVerified}
          />

          <MobileField
            phone={formData.phone}
            onChange={handleChange}
            verified={mobileVerified}
            setVerified={setMobileVerified}
          />

          <PasswordFields
            password={formData.password}
            confirmPassword={formData.confirmPassword}
            showPassword={showPassword}
            showConfirmPassword={showConfirmPassword}
            setShowPassword={setShowPassword}
            setShowConfirmPassword={setShowConfirmPassword}
            onChange={handleChange}
          />

          <button
            onClick={handleRegister}
            disabled={!emailVerified || !mobileVerified || loading}
            className={`w-full py-4 px-6 rounded-xl font-bold text-white text-lg transition-colors mt-8 ${
              emailVerified && mobileVerified && !loading
                ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer shadow-lg'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

          <div className="text-center pt-6 border-t-2 border-gray-200">
            <p className="text-gray-600 text-lg">
              Already have an account?{' '}
              <Link href="/login" className="text-blue-600 font-bold hover:underline">
                Login Here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </Spin>
  );
}

// Company Registration Form
function CompanyForm({ registerUser, router }: any) {
  const [formData, setFormData] = useState<FormDataType>({
    name: '',
    contactPersonName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [emailVerified, setEmailVerified] = useState(false);
  const [mobileVerified, setMobileVerified] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    if (!emailVerified) {
      toast.error('Please verify your email');
      return;
    }
    if (!mobileVerified) {
      toast.error('Please verify your mobile number');
      return;
    }
    if (!formData.name.trim()) {
      toast.error('Please enter company name');
      return;
    }
    if (!formData.contactPersonName?.trim()) {
      toast.error('Please enter contact person name');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters!');
      return;
    }

    setLoading(true);
    try {
      console.log('📡 REGISTER PAGE: Calling registerUser for Company');
      await registerUser({
        name: formData.name,
        ownerName: formData.name,
        contactPersonName: formData.contactPersonName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        type: 'company',
      });

      console.log('✅ REGISTER PAGE: Registration successful');
      toast.success('🎉 Registration successful! Redirecting to login...');

      setTimeout(() => {
        router.replace('/login');
      }, 1500);
    } catch (error: any) {
      console.error('❌ REGISTER PAGE: Error:', error);
      const errorMessage = error.message || 'Registration failed. Please try again.';

      if (errorMessage.toLowerCase().includes('email')) {
        toast.error('❌ Email already exists! Please use a different email.');
      } else if (errorMessage.toLowerCase().includes('phone')) {
        toast.error('❌ Phone number already exists! Please use a different phone.');
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Spin spinning={loading} delay={300}>
      <div className="bg-white rounded-3xl shadow-2xl p-12">
        <div className="mb-8 pb-8 border-b-2 border-blue-100">
          <p className="text-gray-600 text-center">Registering as:</p>
          <p className="text-4xl font-bold text-blue-600 text-center mt-2 flex items-center justify-center gap-3">
            <Building2 size={40} />
            Company
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-lg font-semibold text-gray-800 mb-3">Company Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-6 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="Enter company name"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-800 mb-3">Contact Person Name *</label>
            <input
              type="text"
              name="contactPersonName"
              value={formData.contactPersonName}
              onChange={handleChange}
              className="w-full px-6 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="Enter contact person name"
            />
          </div>

          <EmailField
            email={formData.email}
            onChange={handleChange}
            verified={emailVerified}
            setVerified={setEmailVerified}
          />

          <MobileField
            phone={formData.phone}
            onChange={handleChange}
            verified={mobileVerified}
            setVerified={setMobileVerified}
          />

          <PasswordFields
            password={formData.password}
            confirmPassword={formData.confirmPassword}
            showPassword={showPassword}
            showConfirmPassword={showConfirmPassword}
            setShowPassword={setShowPassword}
            setShowConfirmPassword={setShowConfirmPassword}
            onChange={handleChange}
          />

          <button
            onClick={handleRegister}
            disabled={!emailVerified || !mobileVerified || loading}
            className={`w-full py-4 px-6 rounded-xl font-bold text-white text-lg transition-colors mt-8 ${
              emailVerified && mobileVerified && !loading
                ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer shadow-lg'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

          <div className="text-center pt-6 border-t-2 border-gray-200">
            <p className="text-gray-600 text-lg">
              Already have an account?{' '}
              <Link href="/login" className="text-blue-600 font-bold hover:underline">
                Login Here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </Spin>
  );
}

// Transporter Registration Form
function TransporterForm({ registerUser, router }: any) {
  const [formData, setFormData] = useState<FormDataType>({
    name: '',
    contactPersonName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [emailVerified, setEmailVerified] = useState(false);
  const [mobileVerified, setMobileVerified] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    if (!emailVerified) {
      toast.error('Please verify your email');
      return;
    }
    if (!mobileVerified) {
      toast.error('Please verify your mobile number');
      return;
    }
    if (!formData.name.trim()) {
      toast.error('Please enter transporter name');
      return;
    }
    if (!formData.contactPersonName?.trim()) {
      toast.error('Please enter contact person name');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters!');
      return;
    }

    setLoading(true);
    try {
      console.log('📡 REGISTER PAGE: Calling registerUser for Transporter');
      await registerUser({
        name: formData.name,
        ownerName: formData.name,
        contactPersonName: formData.contactPersonName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        type: 'transporter',
      });

      console.log('✅ REGISTER PAGE: Registration successful');
      toast.success('🎉 Registration successful! Redirecting to login...');

      setTimeout(() => {
        router.replace('/login');
      }, 1500);
    } catch (error: any) {
      console.error('❌ REGISTER PAGE: Error:', error);
      const errorMessage = error.message || 'Registration failed. Please try again.';

      if (errorMessage.toLowerCase().includes('email')) {
        toast.error('❌ Email already exists! Please use a different email.');
      } else if (errorMessage.toLowerCase().includes('phone')) {
        toast.error('❌ Phone number already exists! Please use a different phone.');
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Spin spinning={loading} delay={300}>
      <div className="bg-white rounded-3xl shadow-2xl p-12">
        <div className="mb-8 pb-8 border-b-2 border-blue-100">
          <p className="text-gray-600 text-center">Registering as:</p>
          <p className="text-4xl font-bold text-orange-600 text-center mt-2 flex items-center justify-center gap-3">
            <Truck size={40} />
            Transporter
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-lg font-semibold text-gray-800 mb-3">Transporter Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-6 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="Enter transporter name"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-800 mb-3">Contact Person Name *</label>
            <input
              type="text"
              name="contactPersonName"
              value={formData.contactPersonName}
              onChange={handleChange}
              className="w-full px-6 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="Enter your name"
            />
          </div>

          <EmailField
            email={formData.email}
            onChange={handleChange}
            verified={emailVerified}
            setVerified={setEmailVerified}
          />

          <MobileField
            phone={formData.phone}
            onChange={handleChange}
            verified={mobileVerified}
            setVerified={setMobileVerified}
          />

          <PasswordFields
            password={formData.password}
            confirmPassword={formData.confirmPassword}
            showPassword={showPassword}
            showConfirmPassword={showConfirmPassword}
            setShowPassword={setShowPassword}
            setShowConfirmPassword={setShowConfirmPassword}
            onChange={handleChange}
          />

          <button
            onClick={handleRegister}
            disabled={!emailVerified || !mobileVerified || loading}
            className={`w-full py-4 px-6 rounded-xl font-bold text-white text-lg transition-colors mt-8 ${
              emailVerified && mobileVerified && !loading
                ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer shadow-lg'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

          <div className="text-center pt-6 border-t-2 border-gray-200">
            <p className="text-gray-600 text-lg">
              Already have an account?{' '}
              <Link href="/login" className="text-blue-600 font-bold hover:underline">
                Login Here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </Spin>
  );
}

// Shared Components
function EmailField({ email, onChange, verified, setVerified }: any) {
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    if (!email) {
      toast.error('Please enter email address');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setOtpSent(true);
      setOtpInput('');
      toast.success('OTP sent to your email');
    } catch (error: any) {
      toast.error(error.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (!otpInput || otpInput.length < 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }
    setLoading(true);
    try {
      setVerified(true);
      setOtpSent(false);
      toast.success('Email verified successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to verify OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setVerified(false);
    setOtpSent(false);
    setOtpInput('');
  };

  return (
    <div>
      <label className="block text-lg font-semibold text-gray-800 mb-3">Email Address *</label>
      <div className="flex gap-3 mb-3">
        <input
          type="email"
          name="email"
          value={email}
          onChange={onChange}
          disabled={verified}
          className="flex-1 px-6 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          placeholder="Enter your email"
        />
        {!verified && !otpSent && (
          <button
            onClick={handleSendOtp}
            disabled={loading}
            className="px-8 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors whitespace-nowrap disabled:opacity-50 text-lg"
          >
            Send OTP
          </button>
        )}
      </div>

      {verified && (
        <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4 flex items-center justify-between">
          <span className="flex items-center gap-3 text-green-700 font-semibold text-lg">
            <CheckCircle size={24} />
            Email verified!
          </span>
          <button
            onClick={handleEdit}
            className="text-sm bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Edit
          </button>
        </div>
      )}

      {otpSent && !verified && (
        <div className="bg-blue-50 border-2 border-blue-400 rounded-xl p-6">
          <p className="font-bold text-gray-800 mb-2 text-lg">Email OTP sent</p>
          <p className="text-gray-600 mb-4">Test OTP: <span className="font-bold text-blue-600">722751</span></p>
          <div className="flex gap-3">
            <input
              type="text"
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              className="flex-1 px-6 py-3 text-lg border-2 border-gray-300 rounded-xl"
              placeholder="Enter OTP"
              maxLength={6}
            />
            <button
              onClick={handleVerify}
              disabled={loading}
              className="px-8 py-3 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 text-lg"
            >
              Verify
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MobileField({ phone, onChange, verified, setVerified }: any) {
  const [otpSent, setOtpSent] = useState(false);
  const [otpInputs, setOtpInputs] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  const handleSendOtp = async () => {
    if (!phone) {
      toast.error('Please enter mobile number');
      return;
    }
    if (phone.length !== 10) {
      toast.error('Mobile number must be 10 digits');
      return;
    }
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setOtpSent(true);
      setOtpInputs(['', '', '', '', '', '']);
      setTimer(60);
      toast.success('OTP sent to your mobile');

      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (error: any) {
      toast.error(error.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^[0-9]*$/.test(value)) {
      const newInputs = [...otpInputs];
      newInputs[index] = value;
      setOtpInputs(newInputs);
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`)?.focus();
      }
    }
  };

  const handleVerify = async () => {
    const otp = otpInputs.join('');
    if (!otp || otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }
    setLoading(true);
    try {
      setVerified(true);
      setOtpSent(false);
      toast.success('Mobile verified successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to verify OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setVerified(false);
    setOtpSent(false);
    setOtpInputs(['', '', '', '', '', '']);
    setTimer(0);
  };

  const handleResend = () => {
    setOtpInputs(['', '', '', '', '', '']);
    setTimer(60);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    toast.success('OTP resent to your mobile');
  };

  return (
    <div>
      <label className="block text-lg font-semibold text-gray-800 mb-3">Mobile Number *</label>
      <div className="flex gap-3 mb-3">
        <input
          type="tel"
          name="phone"
          value={phone}
          onChange={onChange}
          disabled={verified}
          className="flex-1 px-6 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          placeholder="Enter 10-digit mobile number"
          maxLength={10}
        />
        {!verified && !otpSent && (
          <button
            onClick={handleSendOtp}
            disabled={loading}
            className="px-8 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors whitespace-nowrap disabled:opacity-50 text-lg"
          >
            Send OTP
          </button>
        )}
      </div>

      {verified && (
        <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4 flex items-center justify-between">
          <span className="flex items-center gap-3 text-green-700 font-semibold text-lg">
            <CheckCircle size={24} />
            Mobile verified!
          </span>
          <button
            onClick={handleEdit}
            className="text-sm bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Edit
          </button>
        </div>
      )}

      {otpSent && !verified && (
        <div className="bg-blue-50 border-2 border-blue-400 rounded-xl p-6">
          <p className="font-bold text-gray-800 mb-2 text-lg">OTP Sent</p>
          <div className="flex gap-2 mb-4">
            {otpInputs.map((val, idx) => (
              <input
                key={idx}
                id={`otp-${idx}`}
                type="text"
                value={val}
                onChange={(e) => handleOtpChange(idx, e.target.value)}
                className="w-14 h-14 text-center border-2 border-blue-400 rounded-lg text-2xl font-bold"
                maxLength={1}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleVerify}
              disabled={loading}
              className="px-8 py-3 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 text-lg"
            >
              Verify
            </button>
            <button
              onClick={handleResend}
              disabled={timer > 0}
              className="px-8 py-3 bg-gray-300 text-gray-700 rounded-xl font-bold text-lg disabled:opacity-50"
            >
              Resend
            </button>
            {timer > 0 && (
              <span className="py-3 text-blue-600 font-bold text-lg">{timer}s</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function PasswordFields({ password, confirmPassword, showPassword, showConfirmPassword, setShowPassword, setShowConfirmPassword, onChange }: any) {
  return (
    <>
      <div>
        <label className="block text-lg font-semibold text-gray-800 mb-3">Password *</label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={password}
            onChange={onChange}
            className="w-full px-6 py-3 pr-14 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="Create a password (min 6 characters)"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-3.5 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-lg font-semibold text-gray-800 mb-3">Confirm Password *</label>
        <div className="relative">
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            name="confirmPassword"
            value={confirmPassword}
            onChange={onChange}
            className="w-full px-6 py-3 pr-14 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="Confirm your password"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-3.5 text-gray-500 hover:text-gray-700"
          >
            {showConfirmPassword ? <EyeOff size={24} /> : <Eye size={24} />}
          </button>
        </div>
      </div>
    </>
  );
}