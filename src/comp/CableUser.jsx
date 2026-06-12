import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Tv, Monitor, Film, Radio, CreditCard, Wallet, 
  ShoppingBag, CheckCircle, Loader2, DollarSign, Send,
  Shield, Smartphone, Package, Clock, Star, Users,
  Layers, Award, Heart, Box, AlertCircle, ChevronRight,
  Key, Eye, EyeOff
} from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// Custom Tag component
const Tag = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
    <line x1="7" y1="7" x2="7.01" y2="7"/>
  </svg>
);

function CablePurchaseForm() {

const MySwal = withReactContent(Swal)

const back_end_url= import.meta.env.VITE_BACK_END_URL

  const [formData, setFormData] = useState({
    smartCardNumber: '',
    provider: '',
    providerId: '',
    plan: '',
    planId: '',
    amount: '',
    paymentMethod: 'wallet',
    transactionPin: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingProviders, setIsFetchingProviders] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [providers, setProviders] = useState([]);
  const [subscriptionPlans, setSubscriptionPlans] = useState({});
  const [fetchError, setFetchError] = useState(null);
  const [selectedPlanDetails, setSelectedPlanDetails] = useState(null);
  const [showPin, setShowPin] = useState(false);
  const [balance, setBalance] = useState(null)
  
  // IUC Verification states
  const [isVerifyingIUC, setIsVerifyingIUC] = useState(false);
  const [iucVerificationResult, setIucVerificationResult] = useState(null);
  const [isIUCVerified, setIsIUCVerified] = useState(false);

  // Payment methods
  const paymentMethods = [
    { id: 'wallet', name: 'Wallet Balance', icon: <Wallet className="w-4 h-4" /> },
    { id: 'card', name: 'Debit Card', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'bank', name: 'Bank Transfer', icon: <ShoppingBag className="w-4 h-4" /> },
  ];

  const getIconComponent = (iconName, className = "w-5 h-5") => {
    switch(iconName?.toLowerCase()) {
      case 'tv': return <Tv className={className} />;
      case 'monitor': return <Monitor className={className} />;
      case 'film': return <Film className={className} />;
      case 'radio': return <Radio className={className} />;
      default: return <Tv className={className} />;
    }
  };

  // Verify IUC Number function
  const verifyIUCNumber = async () => {
    if (!formData.smartCardNumber || !formData.providerId) {
      toast.error('Please select a provider and enter Smart Card number first');
      return false;
    }

    if (formData.smartCardNumber.length < 10) {
      toast.error('Please enter a valid Smart Card/IUC number (minimum 10 digits)');
      return false;
    }

    setIsVerifyingIUC(true);
    setIucVerificationResult(null);
    
    try {
      const response = await axios.post(
        back_end_url+"/cable/verify-iuc",
        {
          smartCardNumber: formData.smartCardNumber,
          providerId: formData.providerId,
          provider: formData.provider
        },
        { withCredentials: true }
      );
      console.log('IUC Verification Response:', response.data);

      if (response.data.status === 'success') {
        setIucVerificationResult(response.data);
        setIsIUCVerified(true);
        toast.success(`✓ IUC Number Verified! Subscriber: ${response.data.name || response.data.subscriberName || 'Verified'}`);
        return true;
      } else {
        setIsIUCVerified(false);
        toast.error(response.data.message || 'Invalid IUC number. Please check and try again.');
        return false;
      }
    } catch (error) {
      console.error('IUC Verification Error:', error);
      setIsIUCVerified(false);
      
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error || 
                          'Failed to verify IUC number. Please try again.';
      
      toast.error(errorMessage);
      return false;
    } finally {
      setIsVerifyingIUC(false);
    }
  };

  // Fetch plans for a specific provider
  const fetchPlansForProvider = async (providerId) => {
    try {
      const response = await fetch(`${back_end_url}/cable/providers/${providerId}/plans`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const plansData = await response.json();
      console.log(`Fetched plans for ${providerId}:`, plansData);
      
      // Handle both array and single object responses
      const plansArray = Array.isArray(plansData) ? plansData : [plansData];
      
      return plansArray.map(plan => ({
        internalId: plan.id,
        planId: plan.planId,  // This will be 15 from your API
        name: plan.name,
        price: plan.price,
        channels: Array.isArray(plan.channels) ? plan.channels.join(', ') : plan.channels,
        quality: plan.quality,
        screens: plan.screens,
        validity: plan.validity,
        popular: plan.popular || false,
        category: plan.category || 'standard',
        features: plan.features || []
      }));
    } catch (error) {
      console.error(`Error fetching plans for ${providerId}:`, error);
      return [];
    }
  };

  // Fetch providers from API
  useEffect(() => {
    const fetchProviders = async () => {
      setIsFetchingProviders(true);
      setFetchError(null);
      
      try {
        const response = await fetch(back_end_url+'/cable/providers', {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const providersData = await response.json();
        console.log('Fetched providers data:', providersData);
        
        // Transform API response to providers array
        const providersArray = Array.isArray(providersData) ? providersData : [providersData];
        
        const transformedProviders = providersArray.map(provider => ({
          id: provider.id,
          name: provider.name,
          description: provider.description,
          subscribers: provider.subscribers,
          icon: getIconComponent(provider.icon),
          color: provider.bg || 'bg-gray-50',
          borderColor: provider.border || 'border-gray-200',
          textColor: provider.text || 'text-gray-800',
          iconBg: provider.iconBg || 'bg-gray-100'
        }));

        setProviders(transformedProviders);
        
        // Fetch plans for each provider
        const plansLookup = {};
        for (const provider of providersArray) {
          const plans = await fetchPlansForProvider(provider.id);
          plansLookup[provider.id] = plans;
        }
        setSubscriptionPlans(plansLookup);
        console.log('Plans lookup:', plansLookup);
        
      } catch (error) {
        console.error('Error fetching providers:', error);
        setFetchError(error.message);
      } finally {
        setIsFetchingProviders(false);
      }
    };

    fetchProviders();
  }, []);

  useEffect(() => {
    axios.get(back_end_url+"/services/balance", {
      withCredentials: true
    })
    .then(response => {
      console.log("Balance data:", response.data);
      setBalance(response.data.balance);
    })
    .catch(error => {
      console.error("Error fetching balance:", error);
    });
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'transactionPin') {
      const numericValue = value.replace(/[^0-9]/g, '');
      if (numericValue.length <= 4) {
        setFormData(prev => ({ ...prev, [name]: numericValue }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    if (name === 'smartCardNumber') {
      setIsIUCVerified(false);
      setIucVerificationResult(null);
    }
  };

  const handleProviderSelect = (provider) => {
    console.log('Selected provider:', provider);
    setFormData(prev => ({ 
      ...prev, 
      provider: provider.name,
      providerId: provider.id,
      smartCardNumber: '',
      plan: '',
      planId: '',
      amount: '',
      transactionPin: ''
    }));
    setSelectedPlanDetails(null);
    setIsIUCVerified(false);
    setIucVerificationResult(null);
    setMessage({ type: '', text: '' });
  };

  const handlePlanSelect = (plan) => {
    console.log('=== PLAN SELECTED ===');
    console.log('Full plan object:', plan);
    console.log('Plan ID (planId):', plan.planId);
    console.log('Plan name:', plan.name);
    console.log('Plan price:', plan.price);
    
    if (!plan.planId) {
      console.error('planId is undefined! Plan object:', plan);
      toast.error('Plan ID is missing. Please refresh and try again.');
      return;
    }
    
    setFormData(prev => ({ 
      ...prev, 
      plan: plan.name,
      planId: plan.planId,
      amount: plan.price
    }));
    setSelectedPlanDetails(plan);
    
    setTimeout(() => {
      console.log('Updated formData after plan selection:', formData);
    }, 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    // Validation
    if (!formData.providerId) {
      toast.error('Please select a TV provider');
      setIsLoading(false);
      return;
    }

    if (!formData.smartCardNumber) {
      toast.error('Please enter your Smart Card/IUC number');
      setIsLoading(false);
      return;
    }

    if (!formData.planId || !formData.amount) {
      toast.error('Please select a subscription plan');
      setIsLoading(false);
      return;
    }

    if (!isIUCVerified) {
      toast.error('Please verify your IUC number before proceeding');
      setIsLoading(false);
      return;
    }

    if (!formData.transactionPin) {
      toast.error('Please enter your transaction PIN');
      setIsLoading(false);
      return;
    }

    if (formData.transactionPin.length !== 4) {
      toast.error('Transaction PIN must be 4 digits');
      setIsLoading(false);
      return;
    }

    // Prepare submission data
    const submissionData = {
      smartCardNumber: formData.smartCardNumber,
      provider: formData.provider,
      providerId: formData.providerId,
      plan: formData.plan,
      planId: parseInt(formData.planId),
      amount: parseFloat(formData.amount),
      paymentMethod: formData.paymentMethod,
      transactionPin: formData.transactionPin,
      verifiedIUC: true,
      subscriberInfo: iucVerificationResult
    };

    console.log('=== SUBMITTING CABLE SUBSCRIPTION ===');
    console.log('Provider ID:', submissionData.providerId);
    console.log('Plan Name:', submissionData.plan);
    console.log('Plan ID being sent:', submissionData.planId);
    console.log('Amount:', submissionData.amount);
    console.log('Smart Card:', submissionData.smartCardNumber);

    try {
      const response = await axios.post(
        back_end_url+"/services/cable",
        submissionData,
        { withCredentials: true }
      );

      console.log("Response:", response.data);

      if(response.data.status === "success"){
        MySwal.fire({
          text: response.data.message || "Cable TV subscription successful!",
          title: "Success",
          icon: "success",
          draggable: true
        });
        
        // Reset form after successful submission
        setFormData({
          smartCardNumber: '',
          provider: '',
          providerId: '',
          plan: '',
          planId: '',
          amount: '',
          paymentMethod: 'wallet',
          transactionPin: ''
        });
        setSelectedPlanDetails(null);
        setIsIUCVerified(false);
        setIucVerificationResult(null);
        
        // Refresh balance
        const balanceResponse = await axios.get(back_end_url+"/services/balance", {
          withCredentials: true
        });
        setBalance(balanceResponse.data.balance);
        
      } else {
        MySwal.fire({
          text: response.data.message || "Subscription failed. Please try again.",
          title: "Error Occurred",
          icon: "error",
          draggable: true
        });
      }
      
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      
      if (error.response) {
        if (error.response.status === 401) {
          toast.error('Invalid transaction PIN. Please try again.');
        } else if (error.response.status === 402) {
          toast.error('Insufficient balance. Please fund your wallet.');
        } else {
          const errorMsg = error.response.data?.message || 'Subscription failed. Please try again.';
          toast.error(errorMsg);
        }
      } else {
        toast.error('Network error. Please check your connection.');
      }
      
      setFormData(prev => ({ ...prev, transactionPin: '' }));
      
    } finally {
      setIsLoading(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Get current provider object
  const currentProvider = providers.find(p => p.id === formData.providerId);
  const availablePlans = formData.providerId ? subscriptionPlans[formData.providerId] || [] : [];

  console.log('Available plans for provider:', formData.providerId, availablePlans);

  // Group plans by category
  const groupedPlans = availablePlans.reduce((acc, plan) => {
    const category = plan.category || 'standard';
    if (!acc[category]) acc[category] = [];
    acc[category].push(plan);
    return acc;
  }, {});

  const categoryConfig = {
    premium: { icon: Award, label: 'Premium', color: 'text-purple-600', bg: 'bg-purple-50' },
    compact: { icon: Layers, label: 'Compact', color: 'text-blue-600', bg: 'bg-blue-50' },
    value: { icon: Heart, label: 'Value', color: 'text-green-600', bg: 'bg-green-50' },
    basic: { icon: Box, label: 'Basic', color: 'text-orange-600', bg: 'bg-orange-50' },
    standard: { icon: Package, label: 'Standard', color: 'text-gray-600', bg: 'bg-gray-50' }
  };

  // Loading state
  if (isFetchingProviders) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <ToastContainer />
        <div className="bg-white rounded-xl shadow-lg border p-12">
          <div className="flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-12 h-12 animate-spin text-orange-600" />
            <p className="text-gray-600 text-lg">Loading TV providers...</p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (fetchError) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <ToastContainer />
        <div className="bg-white rounded-xl shadow-lg border p-12">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <AlertCircle className="w-16 h-16 text-red-500" />
            <h2 className="text-2xl font-bold text-gray-900">Failed to Load Providers</h2>
            <p className="text-gray-600">{fetchError}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <ToastContainer position="top-right" autoClose={5000} />
      
      {/* Header with User Info */}
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Purchase Cable TV Plans</h1>
            <p className="text-gray-600">Pay for DStv, GOtv, StarTimes and other cable TV subscriptions instantly</p>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-3 rounded-xl">
            <div className="flex items-center gap-2">
              <Wallet className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-xs text-gray-600">Wallet Balance</p>
                <p className="font-bold text-blue-600">₦{balance?.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Form */}
        <div className="lg:col-span-2">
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
                  <Shield className="w-5 h-5 mt-0.5 flex-shrink-0" />
                )}
                <span className="text-sm">{message.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step 1: Provider Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Step 1: Select TV Provider
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {providers.map((provider) => (
                    <button
                      type="button"
                      key={provider.id}
                      onClick={() => handleProviderSelect(provider)}
                      className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl transition-all ${
                        formData.providerId === provider.id
                          ? `${provider.color} border-orange-500 scale-105 shadow-md`
                          : `border-gray-200 hover:border-gray-300 hover:bg-gray-50`
                      }`}
                    >
                      <div className={`mb-2 p-2 rounded-full ${formData.providerId === provider.id ? provider.iconBg : 'bg-gray-100'}`}>
                        {provider.icon}
                      </div>
                      <span className="font-medium">{provider.name}</span>
                      <span className="text-xs text-gray-400 mt-1">ID: {provider.id}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Smart Card Number with Verification */}
              {formData.providerId && (
                <div className="animate-fadeIn">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4" />
                      Step 2: Smart Card / IUC Number
                    </div>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      name="smartCardNumber"
                      value={formData.smartCardNumber}
                      onChange={handleInputChange}
                      placeholder={`Enter ${currentProvider?.name || ''} Smart Card number`}
                      className={`flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all ${
                        isIUCVerified ? 'border-green-500 bg-green-50' : 'border-gray-300'
                      }`}
                      required
                      disabled={isIUCVerified}
                    />
                    <button
                      type="button"
                      onClick={verifyIUCNumber}
                      disabled={isVerifyingIUC || isIUCVerified || !formData.smartCardNumber || !formData.providerId}
                      className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center gap-2 whitespace-nowrap"
                    >
                      {isVerifyingIUC ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Verifying...
                        </>
                      ) : isIUCVerified ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          Verified
                        </>
                      ) : (
                        'Verify IUC'
                      )}
                    </button>
                  </div>
                  
                  {/* Show verification result details */}
                  {iucVerificationResult && isIUCVerified && (
                    <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <p className="font-semibold text-green-800">IUC Number Verified!</p>
                          <div className="mt-1 space-y-1 text-green-700">
                            {iucVerificationResult.name && (
                              <p><span className="font-medium">Customer:</span> {iucVerificationResult.name}</p>
                            )}
                            {iucVerificationResult.subscriberName && (
                              <p><span className="font-medium">Subscriber:</span> {iucVerificationResult.subscriberName}</p>
                            )}
                            {iucVerificationResult.currentPlan && (
                              <p><span className="font-medium">Current Plan:</span> {iucVerificationResult.currentPlan}</p>
                            )}
                            {iucVerificationResult.expiryDate && (
                              <p><span className="font-medium">Expires:</span> {new Date(iucVerificationResult.expiryDate).toLocaleDateString()}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <p className="text-sm text-gray-500 mt-1">
                    {isIUCVerified 
                      ? '✓ IUC number verified. You can proceed with subscription.' 
                      : `Find your ${currentProvider?.name} Smart Card number on your decoder or last receipt`}
                  </p>
                </div>
              )}

              {/* Step 3: Subscription Plans - Only show if IUC is verified */}
              {formData.providerId && availablePlans.length > 0 && (
                <div className="animate-fadeIn">
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-semibold text-gray-700">
                      Step 3: Select Subscription Plan
                    </label>
                    {!isIUCVerified && formData.smartCardNumber && (
                      <span className="text-xs text-orange-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        Verify IUC first to see plans
                      </span>
                    )}
                  </div>
                  
                  {isIUCVerified ? (
                    Object.entries(groupedPlans).map(([category, plans]) => (
                      <div key={category} className="mb-4">
                        <div className={`flex items-center gap-2 mb-2 px-3 py-1 ${categoryConfig[category]?.bg || 'bg-gray-50'} rounded-lg inline-flex`}>
                          {categoryConfig[category] && React.createElement(categoryConfig[category].icon, { 
                            className: `w-4 h-4 ${categoryConfig[category]?.color || 'text-gray-600'}` 
                          })}
                          <span className={`text-sm font-semibold ${categoryConfig[category]?.color || 'text-gray-700'}`}>
                            {categoryConfig[category]?.label || category.toUpperCase()} PLANS
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {plans.map((plan) => (
                            <div
                              key={plan.internalId}
                              onClick={() => handlePlanSelect(plan)}
                              className={`relative p-4 border-2 rounded-xl cursor-pointer transition-all hover:shadow-md ${
                                formData.planId === plan.planId
                                  ? 'border-orange-500 bg-orange-50'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              {plan.popular && (
                                <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                                  <Star className="w-3 h-3" />
                                  Popular
                                </div>
                              )}
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <div className="font-semibold text-gray-800">{plan.name}</div>
                                  <div className="text-2xl font-bold text-orange-600 mt-1">₦{plan.price.toLocaleString()}</div>
                                  
                                  {/* Display the plan ID from the plans endpoint */}
                                  <div className="mt-2">
                                    <span className="inline-flex items-center gap-1 text-xs font-mono bg-gray-100 px-2 py-1 rounded-md text-gray-700">
                                      <Tag className="w-3 h-3" />
                                      Plan ID: {plan.planId || 'Not set'}
                                    </span>
                                  </div>
                                  
                                  <div className="flex flex-wrap gap-2 mt-2">
                                    {plan.channels && (
                                      <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                                        📺 {plan.channels}
                                      </span>
                                    )}
                                    <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                                      🎬 {plan.quality}
                                    </span>
                                    <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                                      📱 {plan.screens}
                                    </span>
                                  </div>
                                  <div className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {plan.validity}
                                  </div>
                                </div>
                                <ChevronRight className={`w-5 h-5 ${
                                  formData.planId === plan.planId ? 'text-orange-600' : 'text-gray-400'
                                }`} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 bg-gray-50 rounded-xl">
                      <Shield className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                      <p className="text-gray-500">Please verify your IUC number to view subscription plans</p>
                    </div>
                  )}
                </div>
              )}

              {formData.providerId && availablePlans.length === 0 && (
                <div className="text-center py-8 bg-gray-50 rounded-xl">
                  <Package className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-500">No plans available for this provider</p>
                </div>
              )}

              {/* Step 4: Transaction PIN */}
              {isIUCVerified && formData.planId && (
                <div className="animate-fadeIn">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <Key className="w-4 h-4" />
                      Step 4: Transaction PIN
                    </div>
                  </label>
                  <div className="relative">
                    <input
                      type={showPin ? "text" : "password"}
                      name="transactionPin"
                      value={formData.transactionPin}
                      onChange={handleInputChange}
                      placeholder="Enter your 4-digit transaction PIN"
                      className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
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
                  <p className="text-sm text-gray-500 mt-1">Enter your 4-digit transaction PIN to confirm subscription</p>
                </div>
              )}

              {/* Step 5: Payment Method */}
              {isIUCVerified && formData.planId && (
                <div className="animate-fadeIn">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Step 5: Payment Method
                  </label>
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <div
                        key={method.id}
                        onClick={() => handleInputChange({ target: { name: 'paymentMethod', value: method.id } })}
                        className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          formData.paymentMethod === method.id
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${
                            formData.paymentMethod === method.id ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {method.icon}
                          </div>
                          <div>
                            <div className="font-medium">{method.name}</div>
                          </div>
                        </div>
                        {formData.paymentMethod === method.id && (
                          <div className="w-5 h-5 bg-orange-600 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || !formData.smartCardNumber || !formData.providerId || !formData.planId || !isIUCVerified || !formData.transactionPin}
                className="w-full bg-gradient-to-r from-orange-600 to-purple-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-orange-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing Subscription...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Pay ₦{parseInt(formData.amount || 0).toLocaleString()} & Subscribe
                  </>
                )}
              </button>

              {/* Security Note */}
              {isIUCVerified && formData.planId && (
                <div className="text-center text-xs text-gray-500 flex items-center justify-center gap-2">
                  <Shield className="w-3 h-3" />
                  <span>Your transaction is encrypted and secure</span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Right Column - Summary & Info */}
        <div className="lg:col-span-1">
          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow-lg border p-6 mb-6 sticky top-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Provider:</span>
                <span className="font-medium">
                  {currentProvider ? currentProvider.name : 'Not selected'}
                </span>
              </div>
              {formData.providerId && (
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Provider ID:</span>
                  <span className="font-mono text-sm">
                    {formData.providerId}
                  </span>
                </div>
              )}
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Smart Card:</span>
                <span className="font-medium">
                  {formData.smartCardNumber || 'Not entered'}
                  {isIUCVerified && <CheckCircle className="w-3 h-3 text-green-600 inline ml-1" />}
                </span>
              </div>
              {iucVerificationResult?.name && (
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Subscriber:</span>
                  <span className="font-medium text-sm truncate max-w-[150px]">
                    {iucVerificationResult.name}
                  </span>
                </div>
              )}
              {formData.plan && (
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Plan:</span>
                  <span className="font-medium">
                    {formData.plan}
                  </span>
                </div>
              )}
              {formData.planId && (
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Plan ID:</span>
                  <span className="font-mono text-sm font-bold bg-orange-100 px-2 py-0.5 rounded text-orange-700">
                    {formData.planId}
                  </span>
                </div>
              )}
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Amount:</span>
                <span className="font-medium">
                  {formData.amount ? `₦${parseInt(formData.amount).toLocaleString()}` : 'Not set'}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Payment Method:</span>
                <span className="font-medium">
                  {paymentMethods.find(p => p.id === formData.paymentMethod)?.name}
                </span>
              </div>
              
              {formData.amount && (
                <>
                  <div className="border-t border-gray-200 pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900">Total:</span>
                      <span className="text-2xl font-bold text-orange-600">
                        ₦{parseInt(formData.amount).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 pt-2">
                    * Instant activation after payment
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Selected Plan Details */}
          {selectedPlanDetails && (
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border border-orange-100 p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-orange-600" />
                <h4 className="font-semibold text-gray-900">Selected Plan</h4>
              </div>
              <div className="space-y-2">
                <div className="font-bold text-gray-800 text-lg">{selectedPlanDetails.name}</div>
                <div className="text-2xl font-bold text-orange-700">₦{selectedPlanDetails.price.toLocaleString()}</div>
                <div className="text-sm text-gray-600">
                  {selectedPlanDetails.channels && `${selectedPlanDetails.channels} channels • `}
                  {selectedPlanDetails.quality}
                </div>
                <div className="text-sm text-gray-600">
                  {selectedPlanDetails.screens} • {selectedPlanDetails.validity}
                </div>
                
                {/* Display the plan ID from the plans endpoint */}
                <div className="mt-2 pt-2 border-t border-orange-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Plan Identifier:</span>
                    <span className="text-sm font-mono font-bold bg-orange-100 px-3 py-1 rounded-md text-orange-700">
                      {selectedPlanDetails.planId || 'Not available'}
                    </span>
                  </div>
                </div>
                
                {selectedPlanDetails.features && selectedPlanDetails.features.length > 0 && (
                  <div className="mt-3 pt-2 border-t border-orange-100">
                    <p className="text-xs font-semibold text-gray-500 mb-1">FEATURES</p>
                    <div className="flex flex-wrap gap-1">
                      {selectedPlanDetails.features.map((feature, idx) => (
                        <span key={idx} className="text-xs bg-white px-2 py-0.5 rounded-full text-gray-600">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Info Card */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-blue-600" />
              <h4 className="font-semibold text-gray-900">Why Choose Us</h4>
            </div>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                <span>Instant activation within 2 minutes</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                <span>100% secure payment</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                <span>24/7 customer support</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                <span>Best prices guaranteed</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Support Info */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <p>Need help? Contact support at support@cablessubscription.com or call 01-700-0000</p>
        <p className="mt-1">Subscription activation typically takes 1-5 minutes after payment confirmation.</p>
      </div>
    </div>
  );
}

// CSS animations
const styles = `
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
`;

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}

export default CablePurchaseForm;