// UserElectricityBillPayment.jsx (Corrected version with PIN field in form)
import React, { useState } from 'react';
import { useEffect } from "react";
import { 
  Zap, 
  CreditCard, 
  Wallet, 
  CheckCircle,
  Loader2,
  DollarSign,
  Send,
  Shield,
  ShoppingBag,
  Clock,
  Building,
  Lightbulb,
  FileText,
  AlertCircle,
  Search,
  Home,
  Briefcase,
  Landmark,
  ChevronRight,
  User,
  Mail,
  Phone,
  History,
  Star,
  Info,
  ArrowRight,
  Key,
  Eye,
  EyeOff
} from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'


// API Base URL - replace with your actual backend URL


function UserElectricityBillPayment() {


    const MySwal = withReactContent(Swal)
    const API_BASE_URL = import.meta.env.VITE_BACK_END_URL

  const [formData, setFormData] = useState({
    provider: '',
    meterType: 'prepaid',
    meterNumber: '',
    amount: '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    paymentMethod: 'wallet',
    saveDetails: false,
    transactionPin: ''  // Added: transaction PIN
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [meterValidated, setMeterValidated] = useState(false);
  const [customerDetails, setCustomerDetails] = useState(null);
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [step, setStep] = useState(1); 
  const [showPin, setShowPin] = useState(false); // Added: toggle PIN visibility
  const [balance, setBalance]=useState(200)


useEffect(() => {
  fetch(API_BASE_URL + "/services/balance", {
    method: "GET",
    credentials: "include" // equivalent to withCredentials: true
  })
    .then(response => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then(data => {
      console.log("Balance data:", data);
      setBalance(data.balance);
    })
    .catch(error => {
      console.error("Error fetching balance:", error);
    });
}, []);


  const [savedMeters, setSavedMeters] = useState([
    { id: 1, meterNumber: '1234567890', provider: 'ikeja', name: 'Home Meter', lastPaid: '2024-02-15' },
    { id: 2, meterNumber: '0987654321', provider: 'eko', name: 'Office Meter', lastPaid: '2024-02-10' }
  ]);

  // Electricity providers
  const providers = [
    { 
      id: 'ikeja',
      disco:1, 
      name: 'Ikeja Electric', 
      icon: <Zap className="w-5 h-5" />, 
      color: 'bg-yellow-50 border-yellow-200 text-yellow-800',
      regions: ['Lagos Mainland', 'Ikeja', 'Agege', 'Ikorodu']
    },
    { 
      id: 'eko', 
      disco:2,
      name: 'Eko Electric', 
      icon: <Lightbulb className="w-5 h-5" />, 
      color: 'bg-blue-50 border-blue-200 text-blue-800',
      regions: ['Lagos Island', 'Apapa', 'Surulere', 'Festac']
    },
    { 
      id: 'abuja', 
      disco:8,
      name: 'Abuja Disco', 
      icon: <Building className="w-5 h-5" />, 
      color: 'bg-green-50 border-green-200 text-green-800',
      regions: ['Abuja', 'Keffi', 'Suleja', 'Gwagwalada']
    },
    { 
      id: 'ibadan',
      disco:6, 
      name: 'Ibadan Disco', 
      icon: <Home className="w-5 h-5" />, 
      color: 'bg-purple-50 border-purple-200 text-purple-800',
      regions: ['Ibadan', 'Ogbomoso', 'Oyo', 'Osogbo']
    },
    { 
      id: 'kaduna', 
      disco:7,
      name: 'Kaduna Electric', 
      icon: <Briefcase className="w-5 h-5" />, 
      color: 'bg-red-50 border-red-200 text-red-800',
      regions: ['Kaduna', 'Sokoto', 'Zamfara', 'Kebbi']
    },
    { 
      id: 'portharcourt', 
      disco:4,
      name: 'PH Electric', 
      icon: <Landmark className="w-5 h-5" />, 
      color: 'bg-orange-50 border-orange-200 text-orange-800',
      regions: ['Port Harcourt', 'Uyo', 'Calabar', 'Yenagoa']
    }
  ];

  // Preset amounts (in Naira)
  const presetAmounts = [
    { amount: 1000, label: '₦1,000', popular: false },
    { amount: 2000, label: '₦2,000', popular: false },
    { amount: 5000, label: '₦5,000', popular: true },
    { amount: 10000, label: '₦10,000', popular: false },
  ]

  // Payment methods
  const paymentMethods = [
    { id: 'wallet', name: 'Wallet Balance', icon: <Wallet className="w-4 h-4" />, balance: '₦45,430.00', color: 'green' },
    { id: 'card', name: 'Debit Card', icon: <CreditCard className="w-4 h-4" />, color: 'blue' },
    { id: 'bank', name: 'Bank Transfer', icon: <ShoppingBag className="w-4 h-4" />, color: 'purple' },
  ];

  // Meter types
  const meterTypes = [
    { id: 'prepaid', name: 'Prepaid Meter', icon: <Zap className="w-4 h-4" />, description: 'Instant token delivery' },
    { id: 'postpaid', name: 'Postpaid Meter', icon: <FileText className="w-4 h-4" />, description: 'Bill payment' }
  ];

  // Recent transactions
  const recentTransactions = [
    { id: 1, meterNumber: '1234567890', amount: 5000, date: '2024-02-15', status: 'success', provider: 'Ikeja Electric' },
    { id: 2, meterNumber: '0987654321', amount: 10000, date: '2024-02-10', status: 'success', provider: 'Eko Electric' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // For transaction PIN, only allow numbers and limit to 4 digits
    if (name === 'transactionPin') {
      const numericValue = value.replace(/[^0-9]/g, '');
      if (numericValue.length <= 4) {
        setFormData(prev => ({ ...prev, [name]: numericValue }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    }
    
    // Reset validation when meter number changes
    if (name === 'meterNumber') {
      setMeterValidated(false);
      setCustomerDetails(null);
    }
    
    // Clear selected preset if manually typing amount
    if (name === 'amount') {
      setSelectedPreset(null);
    }
  };

  const handlePresetSelect = (amount) => {
    setFormData(prev => ({ ...prev, amount: amount.toString() }));
    setSelectedPreset(amount);
  };

  const loadSavedMeter = (meter) => {
    setFormData(prev => ({ 
      ...prev, 
      meterNumber: meter.meterNumber, 
      provider: meter.provider,
      transactionPin: '' 
    }));
    setMeterValidated(false);
    setCustomerDetails(null);
  };

  // Single function to verify meter for both prepaid and postpaid
  const verifyMeter = async () => {
    if (!formData.meterNumber) {
      setMessage({ type: 'error', text: 'Please enter meter number' });
      return;
    }

    if (!formData.provider) {
      setMessage({ type: 'error', text: 'Please select electricity provider' });
      return;
    }

    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Prepare request payload - same for both meter types
      const requestPayload = {
        meterNumber: formData.meterNumber,
        provider: formData.provider,
        meterType: formData.meterType
      };

      // Single API endpoint for both prepaid and postpaid verification
      const response = await fetch(`${API_BASE_URL}/services/verify-meter`, {
        method: 'POST',
         credentials: "include",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestPayload)
      });
      console.log(requestPayload)
       setMeterValidated(true);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Verification failed');
      }

      const validationData = await response.json();

      console.log('Verification response:', validationData);
      setFormData(prev => ({ ...prev, customerName: validationData.name }));
      setMessage({ type: 'success', text: validationData.name });

      setCustomerDetails({
        name: validationData.name,
        address: validationData.address,
        meterType: validationData.meterType || formData.meterType,
        lastPayment: validationData.lastPaymentDate,
        outstandingBalance: validationData.outstandingAmount || 0,
        estimatedBill: validationData.currentBillAmount || null,
        dueDate: validationData.dueDate || null,
        customerId: validationData.customerId
      });

      
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Verification failed. Please check your details and try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  // Function to submit payment to backend
  const submitPayment = async (paymentData) => {

    console.log(formData)

    try {
      setIsLoading(true)
      const response = await fetch(`${API_BASE_URL}/services/pay-bill`, {
        method: 'POST',
         credentials: "include",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        setIsLoading(false)
        const errorData = await response.json();
        throw new Error(errorData.message || 'Payment failed');
      }

      const data = await response.json();
      console.log(data)
      setIsLoading(false)
     if(data.status=="success"){
          MySwal.fire({
        text: ""+data.message,
        title:"success",
        icon: "success",
        draggable: true
});
        }else{
          MySwal.fire({
          text: ""+data.message,
           title:"Error Ocuured",
            icon: "error",
            draggable: true
});
        }
     
      
    } catch (error) {
      console.error('Payment submission error:', error);
      throw error;
    }
  };

  const handlePayment = async (e) => {

    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    // Validation
    if (!formData.provider) {
      setMessage({ type: 'error', text: 'Please select electricity provider' });
      setIsLoading(false);
      return;
    }

    if (!formData.meterNumber) {
      setMessage({ type: 'error', text: 'Please enter meter number' });
      setIsLoading(false);
      return;
    }

    if (!meterValidated) {
      setMessage({ type: 'error', text: 'Please validate meter first' });
      setIsLoading(false);
      return;
    }

    if (!formData.amount || parseFloat(formData.amount) < 100) {
      setMessage({ type: 'error', text: 'Please enter a valid amount (minimum ₦100)' });
      setIsLoading(false);
      return;
    }

    if (!formData.customerEmail) {
      setMessage({ type: 'error', text: 'Please enter email address' });
      setIsLoading(false);
      return;
    }

    if (!formData.customerPhone) {
      setMessage({ type: 'error', text: 'Please enter phone number' });
      setIsLoading(false);
      return;
    }

    // Validate transaction PIN
    if (!formData.transactionPin) {
      setMessage({ type: 'error', text: 'Please enter your transaction PIN' });
      setIsLoading(false);
      return;
    }

    if (formData.transactionPin.length !== 4) {
      setMessage({ type: 'error', text: 'Transaction PIN must be 4 digits' });
      setIsLoading(false);
      return;
    }

    try {
      // Prepare payment data
      const paymentData = {
        provider: formData.provider,
        providerName: currentProvider?.name,
        meterNumber: formData.meterNumber,
        meterType: formData.meterType,
        amount: parseFloat(formData.amount),
        customerName: customerDetails?.name,
        customerEmail: formData.customerEmail,
        customerPhone: formData.customerPhone,
        paymentMethod: formData.paymentMethod,
        transactionPin: formData.transactionPin, // Added: include transaction PIN
        saveDetails: formData.saveDetails,
        transactionDate: new Date().toISOString(),
        outstandingBalance: customerDetails?.outstandingBalance,
        customerId: customerDetails?.customerId,
        ...(formData.meterType === 'postpaid' && {
          dueDate: customerDetails?.dueDate
        })
      };

      // Submit payment to backend
      const result = await submitPayment(paymentData);
     
      console.log(result)

      // If payment is successful and meter details should be saved
      if (formData.saveDetails && result.success) {
        const newSavedMeter = {
          id: Date.now(),
          meterNumber: formData.meterNumber,
          provider: formData.provider,
          name: customerDetails?.name || `Meter ${formData.meterNumber.slice(-6)}`,
          lastPaid: new Date().toISOString().split('T')[0]
        };
        setSavedMeters(prev => [newSavedMeter, ...prev].slice(0, 5));
      }

      // Reset form and success
      setTimeout(() => {
        handleNewPayment();
      }, 2000);
      
    } catch (error) {
     // Handle different error scenarios
      if (error.message.includes('Invalid transaction PIN') || error.message.includes('401')) {
        toast.error('Invalid transaction PIN. Please try again.', {
          position: "top-right",
          autoClose: 5000,
        });
        setMessage({ type: 'error', text: 'Invalid transaction PIN. Please try again.' });
      } else if (error.message.includes('Insufficient balance') || error.message.includes('402')) {
        toast.error('Insufficient balance. Please fund your wallet.', {
          position: "top-right",
          autoClose: 5000,
        });
        setMessage({ type: 'error', text: 'Insufficient balance. Please fund your wallet.' });
      } else {
        toast.error(error.message || 'Payment failed. Please try again.', {
          position: "top-right",
          autoClose: 5000,
        });
        setMessage({ type: 'error', text: error.message || 'Payment failed. Please try again.' });
      }
      
      // Clear PIN on error for security
      setFormData(prev => ({ ...prev, transactionPin: '' }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewPayment = () => {
    setFormData({
      provider: '',
      meterType: 'prepaid',
      meterNumber: '',
      amount: '',
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      paymentMethod: 'wallet',
      saveDetails: false,
      transactionPin: ''
    });
    setMeterValidated(false);
    setCustomerDetails(null);
    setSelectedPreset(null);
    setStep(1);
    setMessage({ type: '', text: '' });
  };

  const currentProvider = providers.find(p => p.id === formData.provider);
  const selectedPaymentMethod = paymentMethods.find(p => p.id === formData.paymentMethod);



  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6">
      {/* Toast Container */}
      <ToastContainer />

      {/* Header with User Info */}
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Pay Electricity Bill</h1>
            <p className="text-gray-600">Pay your electricity bills instantly for all Nigerian providers</p>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-3 rounded-xl">
            <div className="flex items-center gap-2">
              <Wallet className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-xs text-gray-600">Wallet Balance</p>
                <p className="font-bold text-blue-600">₦{balance}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Form */}
        <div className="lg:col-span-2">
          {/* Progress Steps - Only Step 1 and Step 2 */}
          <div className="flex items-center mb-6">
            <div className={`flex items-center ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                1
              </div>
              <span className="ml-2 text-sm font-medium">Bill Details</span>
            </div>
            <div className="flex-1 h-0.5 mx-4 bg-gray-200">
              <div className={`h-0.5 bg-blue-600 transition-all duration-500 ${step >= 2 ? 'w-full' : 'w-0'}`}></div>
            </div>
            <div className={`flex items-center ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                2
              </div>
              <span className="ml-2 text-sm font-medium">Payment</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg border p-6">
            {message.text && (
              <div className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${
                message.type === 'success' 
                  ? 'bg-green-50 text-green-800 border border-green-200' 
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}>
                {message.type === 'success' ? (
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                )}
                <span className="text-sm">{message.text}</span>
              </div>
            )}

            {/* Step 1: Bill Details */}
            {step === 1 && (
              <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-6">
                {/* Saved Meters */}
                {savedMeters.length > 0 && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Quick Select from Saved Meters
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {savedMeters.map((meter) => (
                        <button
                          type="button"
                          key={meter.id}
                          onClick={() => loadSavedMeter(meter)}
                          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-all"
                        >
                          <History className="w-4 h-4" />
                          {meter.name} ({meter.meterNumber.slice(-6)})
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Provider Selection */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Select Electricity Provider
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {providers.map((provider) => (
                      <button
                        type="button"
                        key={provider.id}
                        onClick={() => handleInputChange({ target: { name: 'provider', value: provider.disco } })}
                        className={`flex items-center gap-3 p-3 border-2 rounded-xl transition-all ${
                          formData.provider === provider.disco
                            ? `${provider.color} border-blue-500 scale-105`
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex-shrink-0">{provider.icon}</div>
                        <div className="text-left">
                          <div className="font-medium text-sm">{provider.name}</div>
                          <div className="text-xs text-gray-500">{provider.regions[0]}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Meter Type & Number */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Meter Type
                    </label>
                    <div className="flex gap-3">
                      {meterTypes.map((type) => (
                        <button
                          type="button"
                          key={type.id}
                          onClick={() => {
                            handleInputChange({ target: { name: 'meterType', value: type.id } });
                            setMeterValidated(false);
                            setCustomerDetails(null);
                          }}
                          className={`flex-1 flex flex-col items-center gap-1 p-3 border-2 rounded-lg transition-all ${
                            formData.meterType === type.id
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          {type.icon}
                          <span className="text-sm font-medium">{type.name}</span>
                          <span className="text-xs text-gray-500">{type.description}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Meter Number
                    </label>
                    <input
                      type="text"
                      name="meterNumber"
                      value={formData.meterNumber}
                      onChange={handleInputChange}
                      placeholder="Enter 11-digit meter number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">Enter the 11-digit meter number on your electricity bill</p>
                  </div>
                </div>

                {/* Validate Button */}
                <button
                  type="button"
                  onClick={verifyMeter}
                  disabled={isLoading || !formData.meterNumber || !formData.provider}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Validating...
                    </>
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      Validate Meter
                    </>
                  )}
                </button>

                {/* Customer Details (after validation) */}
                {meterValidated && customerDetails && (
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200 animate-fadeIn">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-green-800 mb-2">Meter Validated</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                          <div className="flex justify-between">
                            <span className="font-extrabold text-gray-600">Customer Name:</span>
                            <p className="font-medium text-gray-900">{customerDetails.name}</p>
                          </div>
                         
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <Mail className="w-4 h-4 inline mr-1" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="customerEmail"
                      value={formData.customerEmail}
                      onChange={handleInputChange}
                      placeholder="Enter your email for receipt"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <Phone className="w-4 h-4 inline mr-1" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="customerPhone"
                      value={formData.customerPhone}
                      onChange={handleInputChange}
                      placeholder="Enter phone number for token"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                </div>

                {/* Save Meter Details */}
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="saveDetails"
                    checked={formData.saveDetails}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Save this meter for future payments</span>
                </label>

                {/* Continue Button */}
                <button
                  type="submit"
                  disabled={!meterValidated || !formData.provider || !formData.customerEmail || !formData.customerPhone}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
                >
                  Continue to Payment
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <form onSubmit={handlePayment} className="space-y-6">
                {/* Order Summary Card */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Order Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Provider:</span>
                      <span className="font-medium">{currentProvider?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Meter Number:</span>
                      <span className="font-medium">{formData.meterNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Customer:</span>
                      <span className="font-medium">{customerDetails?.name}</span>
                    </div>
                  </div>
                </div>

                {/* Preset Amounts */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Quick Amounts
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                    {presetAmounts.map((preset) => (
                      <button
                        type="button"
                        key={preset.amount}
                        onClick={() => handlePresetSelect(preset.amount)}
                        className={`relative flex items-center justify-center p-3 border-2 rounded-lg transition-all ${
                          selectedPreset === preset.amount
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <span className="font-medium text-sm">{preset.label}</span>
                        {preset.popular && (
                          <span className="absolute -top-2 -right-2 bg-yellow-400 text-xs px-1.5 py-0.5 rounded-full text-white">
                            Popular
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount Input */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      Enter Amount
                    </div>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-600">₦</span>
                    </div>
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleInputChange}
                      placeholder="Enter amount (minimum ₦100)"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      min="100"
                      step="100"
                      required
                    />
                  </div>
                  {formData.meterType === 'postpaid' && customerDetails?.outstandingBalance > 0 && (
                    <p className="text-sm text-orange-600 mt-1">
                      Outstanding balance: ₦{customerDetails.outstandingBalance.toLocaleString()}
                    </p>
                  )}
                </div>

                {/* Transaction PIN Input - Added to form */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <Key className="w-4 h-4" />
                      Transaction PIN
                    </div>
                  </label>
                  <div className="relative">
                    <input
                      type={showPin ? "text" : "password"}
                      name="transactionPin"
                      value={formData.transactionPin}
                      onChange={handleInputChange}
                      placeholder="Enter your 4-digit transaction PIN"
                      className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      maxLength="4"
                      pattern="[0-9]{4}"
                      inputMode="numeric"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPin(!showPin)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-sm text-gray-500">Enter your 4-digit transaction PIN to confirm payment</p>
                    <button
                      type="button"
                      onClick={() => {
                        alert("Please contact support to reset your transaction PIN");
                      }}
                      className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Forgot PIN?
                    </button>
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Payment Method
                  </label>
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <div
                        key={method.id}
                        onClick={() => handleInputChange({ target: { name: 'paymentMethod', value: method.id } })}
                        className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          formData.paymentMethod === method.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${
                            formData.paymentMethod === method.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {method.icon}
                          </div>
                          <div>
                            <div className="font-medium">{method.name}</div>
                            {method.balance && (
                              <div className="text-sm text-green-600 font-medium">{method.balance}</div>
                            )}
                          </div>
                        </div>
                        {formData.paymentMethod === method.id && (
                          <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Security Note */}
                <div className="text-center text-xs text-gray-500 flex items-center justify-center gap-2">
                  <Shield className="w-3 h-3" />
                  <span>Your transaction PIN is encrypted and secure</span>
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setFormData(prev => ({ ...prev, transactionPin: '' }));
                    }}
                    className="flex-1 border-2 border-gray-300 text-gray-700 font-semibold py-4 px-6 rounded-xl hover:bg-gray-50 transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading || !formData.amount || !formData.transactionPin}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                    Bill purchase in progress...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Pay ₦{formData.amount ? parseInt(formData.amount).toLocaleString() : '0'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Right Column - Summary & Info */}
        <div className="lg:col-span-1">
          {/* Recent Transactions */}
          <div className="bg-white rounded-xl shadow-lg border p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <History className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-gray-900">Recent Transactions</h3>
            </div>
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{transaction.provider}</p>
                    <p className="text-xs text-gray-500">Meter: {transaction.meterNumber.slice(-6)}</p>
                    <p className="text-xs text-gray-500">{transaction.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">₦{transaction.amount.toLocaleString()}</p>
                    <span className="text-xs text-green-600 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Success
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info Card */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-blue-600" />
              <h4 className="font-semibold text-gray-900">Why Choose Us</h4>
            </div>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                <span>Instant token delivery via SMS & Email</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                <span>All Nigerian electricity providers supported</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                <span>24/7 customer support</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                <span>No hidden fees or charges</span>
              </li>
            </ul>
          </div>

          {/* Tips Card */}
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border border-yellow-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="w-6 h-6 text-yellow-600" />
              <h4 className="font-semibold text-gray-900">Quick Tips</h4>
            </div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <Info className="w-4 h-4 text-yellow-600 mt-0.5" />
                <span>Double-check your meter number before payment</span>
              </li>
              <li className="flex items-start gap-2">
                <Info className="w-4 h-4 text-yellow-600 mt-0.5" />
                <span>Prepaid meters receive token instantly</span>
              </li>
              <li className="flex items-start gap-2">
                <Info className="w-4 h-4 text-yellow-600 mt-0.5" />
                <span>Save your meter details for faster payments</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Support Info */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <p>Need help? Contact support at support@electricity.com or call 01-700-0000</p>
        <p className="mt-1">Tokens are typically delivered within 2-5 minutes after payment confirmation.</p>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

export default UserElectricityBillPayment;