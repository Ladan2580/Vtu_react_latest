// AirtimePurchaseForm.jsx
import React, { useState,useEffect } from 'react';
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
  Clock,
  Gift,
  Key,
  Eye,
  EyeOff
} from 'lucide-react';

import axios from 'axios'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

function AirtimePurchaseForm() {

  const back_end_url= import.meta.env.VITE_BACK_END_URL

  const MySwal = withReactContent(Swal)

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


  const [formData, setFormData] = useState({
    phoneNumber: '',
    network: '',
    amount: '',
    paymentMethod: 'wallet',
    transactionPin: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [showPin, setShowPin] = useState(false);
  const [balance,setBalance]=useState(null)



  // Network options
  const networks = [
    { id: 'mtn', name: 'MTN', icon: <Zap className="w-5 h-5" />, color: 'bg-yellow-50 border-yellow-200 text-yellow-800' },
    { id: 'airtel', name: 'Airtel', icon: <Wifi className="w-5 h-5" />, color: 'bg-red-50 border-red-200 text-red-800' },
    { id: 'glo', name: 'Glo', icon: <Smartphone className="w-5 h-5" />, color: 'bg-green-50 border-green-200 text-green-800' },
    { id: '9mobile', name: '9mobile', icon: <Radio className="w-5 h-5" />, color: 'bg-purple-50 border-purple-200 text-purple-800' }
  ];

  // Preset airtime amounts
  const presetAmounts = [
    { amount: 100, label: '₦100', icon: <DollarSign className="w-4 h-4" /> },
    { amount: 200, label: '₦200', icon: <DollarSign className="w-4 h-4" /> },
    { amount: 500, label: '₦500', icon: <DollarSign className="w-4 h-4" /> },
    { amount: 1000, label: '₦1,000', icon: <DollarSign className="w-4 h-4" /> },
    { amount: 2000, label: '₦2,000', icon: <DollarSign className="w-4 h-4" /> },
    { amount: 5000, label: '₦5,000', icon: <DollarSign className="w-4 h-4" /> }
  ];

  // Payment methods
  const paymentMethods = [
    { id: 'wallet', name: 'Wallet Balance', icon: <Wallet className="w-4 h-4" />, balance: '₦5,430.00' },
    { id: 'card', name: 'Debit Card', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'bank', name: 'Bank Transfer', icon: <ShoppingBag className="w-4 h-4" /> },
  ];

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
    
    // Clear selected preset if manually typing amount
    if (name === 'amount') {
      setSelectedPreset(null);
    }
  };

  const handlePresetSelect = (amount) => {
    setFormData(prev => ({ ...prev, amount: amount.toString() }));
    setSelectedPreset(amount);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData)
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    // Validation
    if (!formData.phoneNumber) {
      setMessage({ type: 'error', text: 'Please enter phone number' });
      setIsLoading(false);
      return;
    }

    if (!formData.network) {
      setMessage({ type: 'error', text: 'Please select a network' });
      setIsLoading(false);
      return;
    }

    if (!formData.amount || parseFloat(formData.amount) < 50) {
      setMessage({ type: 'error', text: 'Please enter a valid amount (minimum ₦50)' });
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
const back_end_url= import.meta.env.VITE_BACK_END_URL


    // Simulate API call
    const postWithCookies = async () => {
      try {
        const response = await axios.post(
          back_end_url+'/services/airtime',
          formData,
          {
            // This allows the browser to send cookies with the request
            withCredentials: true, 
            headers: {
              'Content-Type': 'application/json'
            }
          }
        );
        
        console.log('Success:', response.data);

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

        
        setIsLoading(false);
        
        window.scrollTo({ top: 0, behavior: "smooth" });

        // Reset form
        setFormData({
          phoneNumber: '',
          network: '',
          amount: '',
          paymentMethod: 'wallet',
          transactionPin: ''
        });
        setSelectedPreset(null);

        // Clear message after 5 seconds
        setTimeout(() => setMessage({ type: '', text: '' }), 5000);

        
      } catch (error) {
        console.error('Request failed:', error);
        setIsLoading(false);
        
        // Handle different error scenarios
        if (error.response) {
          if (error.response.status === 401) {
            setMessage({ type: 'error', text: 'Invalid transaction PIN. Please try again.' });
          } else {
            setMessage({ type: 'error', text: error.response.data?.message || 'Transaction failed. Please try again.' });
          }
        } else {
          setMessage({ type: 'error', text: 'Network error. Please check your connection.' });
        }
        
        // Clear PIN on error
        setFormData(prev => ({ ...prev, transactionPin: '' }));
        
        // Clear message after 5 seconds
        setTimeout(() => setMessage({ type: '', text: '' }), 5000);
      }
    };
    
    await postWithCookies();
  };

  // Get network-specific bonus information
  const getNetworkBonus = (networkId) => {
    const bonuses = {
      mtn: '10% bonus on purchases above ₦500',
      airtel: '5% cashback on all purchases',
      glo: 'Double data on next data purchase',
      '9mobile': 'Free SMS bundle with any purchase'
    };
    return bonuses[networkId] || null;
  };




  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      {/* Header with User Info */}
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Airtime Top Up</h1>
            <p className="text-gray-600">Purchase airtime with Instant delivery</p>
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
                    className="w-full pl-16 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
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
                      onClick={() => handleInputChange({ target: { name: 'network', value: network.id } })}
                      className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl transition-all ${
                        formData.network === network.id
                          ? `${network.color} border-blue-500 scale-105`
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="mb-2">{network.icon}</div>
                      <span className="font-medium">{network.name}</span>
                    </button>
                  ))}
                </div>
                
                {/* Network Bonus Info */}
                {formData.network && getNetworkBonus(formData.network) && (
                  <div className="mt-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
                    <div className="flex items-center gap-2 text-sm text-blue-800">
                      <Gift className="w-4 h-4" />
                      <span>{getNetworkBonus(formData.network)}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Preset Airtime Amounts */}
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
                      className={`flex items-center justify-center gap-1 p-3 border-2 rounded-lg transition-all ${
                        selectedPreset === preset.amount
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {preset.icon}
                      <span className="font-medium text-sm">{preset.label}</span>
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
                    placeholder="Enter custom amount (minimum ₦50)"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    min="50"
                    step="50"
                    required
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">Minimum purchase: ₦50</p>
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

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || !formData.phoneNumber || !formData.network || !formData.amount || !formData.transactionPin}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Airtime purchase in progress...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Buy Airtime Now
                    {formData.amount && (
                      <span className="font-bold">₦{parseInt(formData.amount).toLocaleString()}</span>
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
                  {formData.network 
                    ? networks.find(n => n.id === formData.network)?.name 
                    : 'Not selected'}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Airtime Amount:</span>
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
                  <div className="text-sm text-gray-500 pt-2 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Instant delivery
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Info Card */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-blue-600" />
              <h4 className="font-semibold text-gray-900">Why Choose Us</h4>
            </div>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                <span>Instant airtime credit in seconds</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                <span>No extra fees or hidden charges</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                <span>24/7 automated delivery</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                <span>Earn rewards on every purchase</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Support Info */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <p>Need help? Contact support at support@airtime.com or call 01-700-0000</p>
        <p className="mt-1">Airtime is typically credited within 30 seconds of successful payment.</p>
      </div>
    </div>
  );
}

export default AirtimePurchaseForm;