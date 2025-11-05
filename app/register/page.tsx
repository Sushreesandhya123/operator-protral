// FILE: app/register/page.tsx
// ============================================================================
// TRANSPORTER-ONLY REGISTRATION PAGE
// ============================================================================

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, Eye, EyeOff } from 'lucide-react';
import { Spin } from 'antd';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';

interface FormDataType {
  transporterName: string;
  contactPersonName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export default function RegisterPage() {
  const [formData, setFormData] = useState<FormDataType>({
    transporterName: '',
    contactPersonName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [mobileOtpSent, setMobileOtpSent] = useState(false);
  const [emailOtpInput, setEmailOtpInput] = useState('');
  const [mobileOtpInputs, setMobileOtpInputs] = useState(['', '', '', '', '', '']);
  const [emailVerified, setEmailVerified] = useState(false);
  const [mobileVerified, setMobileVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mobileOtpTimer, setMobileOtpTimer] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const router = useRouter();
  const { register: registerUser, isAuthenticated, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, authLoading, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSendEmailOtp = async () => {
    if (!formData.email) {
      toast.error('Please enter email address');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setEmailOtpSent(true);
      setEmailOtpInput('');
      toast.success('OTP sent to your email');
    } catch (error: any) {
      toast.error(error.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyEmailOtp = async () => {
    if (!emailOtpInput || emailOtpInput.length < 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }
    setLoading(true);
    try {
      setEmailVerified(true);
      setEmailOtpSent(false);
      toast.success('Email verified successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to verify OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleEditEmail = () => {
    setEmailVerified(false);
    setEmailOtpSent(false);
    setEmailOtpInput('');
  };

  const handleSendMobileOtp = async () => {
    if (!formData.phone) {
      toast.error('Please enter mobile number');
      return;
    }
    if (formData.phone.length !== 10) {
      toast.error('Mobile number must be 10 digits');
      return;
    }
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setMobileOtpSent(true);
      setMobileOtpInputs(['', '', '', '', '', '']);
      setMobileOtpTimer(60);
      toast.success('OTP sent to your mobile');

      const interval = setInterval(() => {
        setMobileOtpTimer((prev) => {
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

  const handleMobileOtpInputChange = (index: number, value: string) => {
    if (value.length <= 1 && /^[0-9]*$/.test(value)) {
      const newInputs = [...mobileOtpInputs];
      newInputs[index] = value;
      setMobileOtpInputs(newInputs);
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`)?.focus();
      }
    }
  };

  const handleVerifyMobileOtp = async () => {
    const otp = mobileOtpInputs.join('');
    if (!otp || otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }
    setLoading(true);
    try {
      setMobileVerified(true);
      setMobileOtpSent(false);
      toast.success('Mobile verified successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to verify OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleEditMobile = () => {
    setMobileVerified(false);
    setMobileOtpSent(false);
    setMobileOtpInputs(['', '', '', '', '', '']);
    setMobileOtpTimer(0);
  };

  const handleResendMobileOtp = () => {
    setMobileOtpInputs(['', '', '', '', '', '']);
    setMobileOtpTimer(60);
    const interval = setInterval(() => {
      setMobileOtpTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    toast.success('OTP resent to your mobile');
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
    if (!formData.transporterName.trim()) {
      toast.error('Please enter transporter name');
      return;
    }
    if (!formData.contactPersonName.trim()) {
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
      console.log('📡 REGISTER PAGE: Calling registerTransporter');
      await registerUser({
        transporterName: formData.transporterName,
        contactPersonName: formData.contactPersonName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 px-4 py-12">
      <Spin spinning={loading} delay={300}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-blue-600 mb-4">GoCarriage</h1>
            <p className="text-xl text-blue-700">Transporter Registration</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-12">
            <div className="mb-8 pb-8 border-b-2 border-blue-100">
              <p className="text-gray-600 text-center">Registering as:</p>
              <p className="text-4xl font-bold text-blue-600 text-center mt-2">
                🚚 Transporter
              </p>
            </div>

            <div className="space-y-6">
              {/* Transporter Name */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  Transporter Name *
                </label>
                <input
                  type="text"
                  name="transporterName"
                  value={formData.transporterName}
                  onChange={handleChange}
                  className="w-full px-6 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Enter transporter name"
                />
              </div>

              {/* Contact Person Name */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  Contact Person Name *
                </label>
                <input
                  type="text"
                  name="contactPersonName"
                  value={formData.contactPersonName}
                  onChange={handleChange}
                  className="w-full px-6 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Enter your name"
                />
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  Email Address *
                </label>
                <div className="flex gap-3 mb-3">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="flex-1 px-6 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="Enter your email"
                    disabled={emailVerified}
                  />
                  {!emailVerified && !emailOtpSent && (
                    <button
                      onClick={handleSendEmailOtp}
                      disabled={loading}
                      className="px-8 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors whitespace-nowrap disabled:opacity-50 text-lg"
                    >
                      Send OTP
                    </button>
                  )}
                </div>

                {emailVerified && (
                  <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4 flex items-center justify-between">
                    <span className="flex items-center gap-3 text-green-700 font-semibold text-lg">
                      <CheckCircle size={24} />
                      Email verified!
                    </span>
                    <button
                      onClick={handleEditEmail}
                      className="text-sm bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>
                  </div>
                )}

                {emailOtpSent && !emailVerified && (
                  <div className="bg-blue-50 border-2 border-blue-400 rounded-xl p-6">
                    <p className="font-bold text-gray-800 mb-2 text-lg">Email OTP sent</p>
                    <p className="text-gray-600 mb-4">Test OTP: <span className="font-bold text-blue-600">722751</span></p>
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={emailOtpInput}
                        onChange={(e) => setEmailOtpInput(e.target.value)}
                        className="flex-1 px-6 py-3 text-lg border-2 border-gray-300 rounded-xl"
                        placeholder="Enter OTP"
                        maxLength={6}
                      />
                      <button
                        onClick={handleVerifyEmailOtp}
                        disabled={loading}
                        className="px-8 py-3 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 text-lg"
                      >
                        Verify
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  Mobile Number *
                </label>
                <div className="flex gap-3 mb-3">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="flex-1 px-6 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="Enter 10-digit mobile number"
                    disabled={mobileVerified}
                    maxLength={10}
                  />
                  {!mobileVerified && !mobileOtpSent && (
                    <button
                      onClick={handleSendMobileOtp}
                      disabled={loading}
                      className="px-8 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors whitespace-nowrap disabled:opacity-50 text-lg"
                    >
                      Send OTP
                    </button>
                  )}
                </div>

                {mobileVerified && (
                  <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4 flex items-center justify-between">
                    <span className="flex items-center gap-3 text-green-700 font-semibold text-lg">
                      <CheckCircle size={24} />
                      Mobile verified!
                    </span>
                    <button
                      onClick={handleEditMobile}
                      className="text-sm bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>
                  </div>
                )}

                {mobileOtpSent && !mobileVerified && (
                  <div className="bg-blue-50 border-2 border-blue-400 rounded-xl p-6">
                    <p className="font-bold text-gray-800 mb-2 text-lg">OTP Sent</p>
                    <div className="flex gap-2 mb-4">
                      {mobileOtpInputs.map((val, idx) => (
                        <input
                          key={idx}
                          id={`otp-${idx}`}
                          type="text"
                          value={val}
                          onChange={(e) => handleMobileOtpInputChange(idx, e.target.value)}
                          className="w-14 h-14 text-center border-2 border-blue-400 rounded-lg text-2xl font-bold"
                          maxLength={1}
                        />
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={handleVerifyMobileOtp}
                        disabled={loading}
                        className="px-8 py-3 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 text-lg"
                      >
                        Verify
                      </button>
                      <button
                        onClick={handleResendMobileOtp}
                        disabled={mobileOtpTimer > 0}
                        className="px-8 py-3 bg-gray-300 text-gray-700 rounded-xl font-bold text-lg"
                      >
                        Resend
                      </button>
                      {mobileOtpTimer > 0 && (
                        <span className="py-3 text-blue-600 font-bold text-lg">{mobileOtpTimer}s</span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  Password *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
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

              {/* Confirm Password */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  Confirm Password *
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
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

              {/* Create Account Button */}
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
        </div>
      </Spin>
    </div>
  );
}