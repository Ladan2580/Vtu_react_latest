// DataPurchaseForm.jsx
import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Wifi, 
  CreditCard, 
  Wallet, 
  Smartphone,
  Zap,
  CheckCircle,
  Loader2,
  DollarSign,
  Send,
  Shield,
  ShoppingBag,
  Radio,
  ChevronRight,
  AlertCircle,
  Key,
  Eye,
  EyeOff
} from 'lucide-react';
import axios from 'axios'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

function DataPurchaseForm() {


 const back_end_url= import.meta.env.VITE_BACK_END_URL

  const MySwal = withReactContent(Swal)

  const [formData, setFormData] = useState({
    phoneNumber: '',
    network: '',
    networkId: '',      // Added: network ID
    planId: '',         // Added: plan ID
    amount: '',
    paymentMethod: 'wallet',
    transactionPin: ''   // Added: transaction PIN
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingNetworks, setIsFetchingNetworks] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [networks, setNetworks] = useState([]);
  const [dataPlans, setDataPlans] = useState({});
  const [fetchError, setFetchError] = useState(null);
  const [selectedPlanDetails, setSelectedPlanDetails] = useState(null);
  const [showPin, setShowPin] = useState(false); // Added: toggle PIN visibility
    const [balance,setBalance]=useState(null)



useEffect(()=>{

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

},[])


  // Payment methods
  const paymentMethods = [
    { id: 'wallet', name: 'Wallet Balance', icon: <Wallet className="w-4 h-4" />, balance: '₦5,430.00' },
    { id: 'card', name: 'Debit Card', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'bank', name: 'Bank Transfer', icon: <ShoppingBag className="w-4 h-4" /> },
  ];

  // Helper function to map icon string to Lucide component
  const getIconComponent = (iconName) => {
    switch(iconName?.toLowerCase()) {
      case 'wifi':
        return <Wifi className="w-5 h-5" />;
      case 'zap':
        return <Zap className="w-5 h-5" />;
      case 'smartphone':
        return <Smartphone className="w-5 h-5" />;
      case 'radio':
        return <Radio className="w-5 h-5" />;
      case 'phone':
        return <Phone className="w-5 h-5" />;
      default:
        return <Wifi className="w-5 h-5" />;
    }
  };

  // Fetch networks data from API
  useEffect(() => {
    const fetchNetworks = async () => {
      setIsFetchingNetworks(true);
      setFetchError(null);
      
      try {
        const response = await fetch(back_end_url+'/data/networks', {
          method: 'GET',
          credentials:"include",
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data)
        
        // Transform API response to networks array
        const transformedNetworks = data.map(network => ({
          id: network.id,
          name: network.name,
          icon: getIconComponent(network.icon),
          color: network.bg || 'bg-gray-50',
          borderColor: network.border || 'border-gray-200',
          textColor: network.text || 'text-gray-800',
          iconBg: network.iconBg || 'bg-gray-100'
        }));

        setNetworks(transformedNetworks);

        // Build data plans lookup from API response
        const plansLookup = {};
        data.forEach(network => {
          if (network.plans && Array.isArray(network.plans)) {
            plansLookup[network.id] = network.plans.map(plan => ({
              id: plan.id,
              amount: plan.amount,
              data: plan.data,
              validity: plan.validity,
              popular: plan.popular || false,
              category: plan.category || 'standard'
            }));
          } else {
            plansLookup[network.id] = [];
          }
        });
        setDataPlans(plansLookup);
        
      } catch (error) {
        console.error('Error fetching networks:', error);
        setFetchError(error.message);
      } finally {
        setIsFetchingNetworks(false);
      }
    };

    fetchNetworks();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // For transaction PIN, only allow numbers and limit to 4 digits
    if (name === 'transactionPin') {
      const numericValue = value.replace(/[^0-9]/g, '');
      if (numericValue.length <= 4) {
        setFormData(prev => ({ ...prev, [name]: numericValue }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handlePlanSelect = (plan) => {
    setFormData(prev => ({ 
      ...prev, 
      amount: plan.amount,
      planId: plan.id
    }));
    setSelectedPlanDetails(plan);
  };

  const handleNetworkSelect = (network) => {
    setFormData(prev => ({ 
      ...prev, 
      network: network.name,
      networkId: network.id,
      amount: '',
      planId: '',
      transactionPin: '' // Clear PIN when network changes
    }));
    setSelectedPlanDetails(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    // Validation
    if (!formData.phoneNumber) {
      setMessage({ type: 'error', text: 'Please enter phone number' });
      setIsLoading(false);
      return;
    }

    if (!formData.network || !formData.networkId) {
      setMessage({ type: 'error', text: 'Please select a network' });
      setIsLoading(false);
      return;
    }

    if (!formData.amount || formData.amount < 50) {
      setMessage({ type: 'error', text: 'Please select a data plan or enter a valid amount (minimum ₦50)' });
      setIsLoading(false);
      return;
    }

    if (formData.phoneNumber.length !== 11) {
      setMessage({ type: 'error', text: 'Phone number must be 11 digits' });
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

    // Prepare submission data with networkId and planId
    const submissionData = {
      phoneNumber: formData.phoneNumber,
      network: formData.network,
      networkId: formData.networkId,
      amount: parseFloat(formData.amount),
      paymentMethod: formData.paymentMethod,
      planId: formData.planId,
      transactionPin: formData.transactionPin // Added: include transaction PIN
    };

    const postWithCookies = async () => {
      try {
        const response = await axios.post(
          back_end_url+'/services/data',
          submissionData,{
      withCredentials: true
    },
          {
            // This allows the browser to send cookies with the request
    
            headers: {
              'Content-Type': 'application/json'
            }
          }
        );
        
        console.log('Success:', response.data);
        
        // Handle successful transaction
        setIsLoading(false);
    
            if(response.data.status=="success"){
          MySwal.fire({
        text: ""+response.data.message,
        title:"success",
        icon: "success",
        draggable: true
});
        }else{
          MySwal.fire({
          text: ""+response.data.message,
           title:"Error Ocuured",
            icon: "error",
            draggable: true
});
        }
        window.scrollTo({ top: 0, behavior: "smooth" });

        // Reset form
        setFormData({
          phoneNumber: '',
          network: '',
          networkId: '',
          planId: '',
          amount: '',
          paymentMethod: 'wallet',
          transactionPin: ''
        });
        setSelectedPlanDetails(null);

        // Clear message after 5 seconds
        setTimeout(() => setMessage({ type: '', text: '' }), 5000);
        
      } catch (error) {
        console.error('Request failed:', error);
        setIsLoading(false);
        
        // Handle different error scenarios
        if (error.response) {
          if (error.response.status === 401) {
            setMessage({ type: 'error', text: 'Invalid transaction PIN. Please try again.' });
          } else if (error.response.status === 402) {
            setMessage({ type: 'error', text: 'Insufficient balance. Please fund your wallet.' });
          } else {
            setMessage({ type: 'error', text: error.response.data?.message || 'Transaction failed. Please try again.' });
          }
        } else {
          setMessage({ type: 'error', text: 'Network error. Please check your connection.' });
        }
        
        // Clear PIN on error for security
        setFormData(prev => ({ ...prev, transactionPin: '' }));
        
        // Clear message after 5 seconds
        setTimeout(() => setMessage({ type: '', text: '' }), 5000);
      }
    };
    
    await postWithCookies();

    console.log('Purchase Submission Data:', submissionData);
  };

  // Get current network object
  const currentNetwork = networks.find(n => n.id === formData.networkId);

  // Loading state
  if (isFetchingNetworks) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-lg border p-12">
          <div className="flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
            <p className="text-gray-600 text-lg">Loading network configurations...</p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (fetchError) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-lg border p-12">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <AlertCircle className="w-16 h-16 text-red-500" />
            <h2 className="text-2xl font-bold text-gray-900">Failed to Load Networks</h2>
            <p className="text-gray-600">{fetchError}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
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
      {/* Header */}
      {/* Header with User Info */}
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Buy data plan</h1>
            <p className="text-gray-600">Purchase mobile data instantly for any Nigerian network</p>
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
              {/* Phone Number */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </div>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-600">+234</span>
                  </div>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    placeholder="Enter 11-digit phone number"
                    className="w-full pl-16 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    maxLength="11"
                    required
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">Enter number without the first zero (e.g., 8012345678)</p>
              </div>

              {/* Network Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Select Network
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {networks.map((network) => (
                    <button
                      type="button"
                      key={network.id}
                      onClick={() => handleNetworkSelect(network)}
                      className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl transition-all ${
                        formData.networkId === network.id
                          ? `${network.color} border-blue-500 scale-105`
                          : `border-gray-200 hover:border-gray-300 hover:bg-gray-50`
                      }`}
                    >
                      <div className={`mb-2 p-2 rounded-full ${formData.networkId === network.id ? network.iconBg : 'bg-gray-100'}`}>
                        {network.icon}
                      </div>
                      <span className="font-medium">{network.name}</span>
                      <span className="text-xs text-gray-400 mt-1">ID: {network.id}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Show selected network ID for confirmation */}
              {formData.networkId && (
                <div className="text-sm text-gray-500 -mt-2">
                  Selected Network ID: <span className="font-mono font-medium text-gray-700">{formData.networkId}</span>
                </div>
              )}

              {/* Data Plans - Show when network is selected */}
              {formData.networkId && dataPlans[formData.networkId] && dataPlans[formData.networkId].length > 0 && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Select Data Plan
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {dataPlans[formData.networkId].map((plan) => (
                      <div
                        key={plan.id}
                        onClick={() => handlePlanSelect(plan)}
                        className={`relative p-4 border-2 rounded-xl cursor-pointer transition-all hover:shadow-md ${
                          formData.planId === plan.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {plan.popular && (
                          <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded-full">
                            Popular
                          </div>
                        )}
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="text-2xl font-bold text-blue-600">₦{plan.amount.toLocaleString()}</div>
                            <div className="text-sm text-gray-600 mt-1">
                              <span className="font-medium">{plan.data}</span> • {plan.validity}
                            </div>
                            <div className="text-xs text-gray-400 mt-1">
                              Plan ID: <span className="font-mono">{plan.id}</span>
                            </div>
                            {plan.category && (
                              <div className="text-xs text-gray-500 mt-1 capitalize">{plan.category}</div>
                            )}
                          </div>
                          <ChevronRight className={`w-5 h-5 ${
                            formData.planId === plan.id ? 'text-blue-600' : 'text-gray-400'
                          }`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Amount Input (disabled if plan selected, but kept for custom amounts) */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    Amount
                  </div>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-600">₦</span>
                  </div>
                  <input
                    disabled
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    placeholder="Enter amount"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
                    min="50"
                    readOnly={!!formData.planId}
                  />
                </div>
                {formData.planId && (
                  <p className="text-xs text-gray-400 mt-1">Amount set from selected plan (Plan ID: {formData.planId})</p>
                )}
              </div>

              {/* Transaction PIN Input */}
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
                  <p className="text-sm text-gray-500">Enter your 4-digit transaction PIN to confirm purchase</p>
                  <button
                    type="button"
                    onClick={() => {
                      // Add forgot PIN functionality here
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
                      className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer ${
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

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || !formData.phoneNumber || !formData.networkId || !formData.amount || !formData.transactionPin}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Data purchase in progress...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Buy Data Now
                    {formData.amount && (
                      <span className="font-bold">₦{parseInt(formData.amount || 0).toLocaleString()}</span>
                    )}
                  </>
                )}
              </button>

              {/* Security Note */}
              <div className="text-center text-xs text-gray-500 flex items-center justify-center gap-2">
                <Shield className="w-3 h-3" />
                <span>Your transaction PIN is encrypted and secure</span>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column - Summary & Info */}
        <div className="lg:col-span-1">
          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow-lg border p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Phone Number:</span>
                <span className="font-medium">
                  {formData.phoneNumber ? `+234 ${formData.phoneNumber}` : 'Not entered'}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Network:</span>
                <span className="font-medium">
                  {currentNetwork ? currentNetwork.name : 'Not selected'}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Network ID:</span>
                <span className="font-mono text-sm">
                  {formData.networkId || 'Not selected'}
                </span>
              </div>
              {formData.planId && (
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Plan ID:</span>
                  <span className="font-mono text-sm">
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
                      <span className="text-2xl font-bold text-blue-600">
                        ₦{parseInt(formData.amount).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 pt-2">
                    * VAT included where applicable
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Selected Plan Details */}
          {selectedPlanDetails && (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100 p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <h4 className="font-semibold text-gray-900">Selected Plan</h4>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-green-700">₦{selectedPlanDetails.amount.toLocaleString()}</div>
                <div className="text-sm font-medium text-gray-700">{selectedPlanDetails.data}</div>
                <div className="text-xs text-gray-500">{selectedPlanDetails.validity}</div>
                <div className="text-xs text-gray-400 mt-2">
                  Plan ID: {selectedPlanDetails.id} • {selectedPlanDetails.category || 'Standard'}
                </div>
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
        <p>Need help? Contact support at support@datatopup.com or call 01-700-0000</p>
        <p className="mt-1">Data activation typically takes 1-5 minutes after payment confirmation.</p>
      </div>
    </div>
  );
}

export default DataPurchaseForm;