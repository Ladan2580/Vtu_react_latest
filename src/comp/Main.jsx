import React from 'react';
import { Smartphone, Wifi, Zap, Tv, CreditCard, Home, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {useState} from 'react'
import { useEffect } from "react";
import axios from 'axios'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MainContent = () => {


  const back_end_url= import.meta.env.VITE_BACK_END_URL
  const navigator = useNavigate()

  const MySwal = withReactContent(Swal)

 const fetchNotification = async () => {
  try {
    const res = await axios.get(
      back_end_url+"/services/admin_notification"
    );

    const data = res.data // this is the object

    MySwal.fire({
      title: data.title,
      text: data.message,
      icon: data.type, // info | success | warning | error
      timer: data.duration,
      timerProgressBar: true,
      showConfirmButton: false,
    });

  } catch (error) {
    console.error("Error fetching notification:", error);
  }
};
  
  const [accountData, setAccountData] = useState({
    balance: "₦*****",
    accountName: "-----------",
    accountNumber: "----------",
    bankName: "-------------",
    lastUpdated: "Today, 10:45 AM"
  })

  // State for popup form
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
 
    name: "",
    phoneNumber: "",
    bankCode: ["20867"],
    accountType: "static",
    id_type: "nin",
    id_number: ""
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const [isBankDetails, setIsBankDetails]=useState(true)

  useEffect(() => {
    fetchNotification();
    axios.get(back_end_url+"/services/balance", {
      withCredentials: true
    })
    .then(response => {
      console.log("Balance data:", response.data);

      setAccountData(prevData => ({
        ...prevData,
        balance: 'N'+response.data.balance,
      }));
    })
    .catch(error => {
      console.error("Error fetching balance:", error);
    });


     axios.get(back_end_url+"/bank/details", {
      withCredentials: true
    })
    .then(response => {
      console.log("Balance data:", response.data);
      setIsBankDetails(false)
      setAccountData(prevData => ({
        ...prevData,
        accountName:response.data.account_name,
        accountNumber:response.data.account_number,
        bankName:response.data.bank_name
      }));
    })
    .catch(error => {
      console.error("Error fetching balance:", error);
    });

  }, []);

  function formatBalance(balance) {
    if (typeof balance === 'string') return balance;
    return balance.toLocaleString();
  }

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle bank code change (for multiple bank codes)
  const handleBankCodeChange = (e) => {
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      bankCode: [value]
    }));
  };

  // Handle form submission
  const handleGenerateAccount = async (e) => {
    e.preventDefault();
    setIsGenerating(true);
    setError("");
    console.log(formData)
    const data={
  "sessionId": "abc123",
  "status":"success",
  "accountNumber": "8523600940",
  "transactionAmount": 5000,
  "settledAmount": 4950,
  "sourceAccountNumber": "0987654321"
}

    try {
      const response = await axios.post(
        back_end_url+"/bank/reserve_account",formData,
        { withCredentials: true }
      );
      
      console.log("Account generated:", response.data);
      location.reload();
      
      // Show success message or update UI as needed
      alert("Account generated successfully!");
      setShowPopup(false);
      
      // Reset form
      setFormData({
        email: "",
        name: "",
        phoneNumber: "",
        bankCode: ["20867"],
        businessId: "xixapay-business-id-123",
        accountType: "static",
        id_type: "nin",
        id_number: ""
      });
      
    } catch (err) {
      console.error("Error generating account:", err);
      setError(err.response?.data?.message || "Failed to generate account. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const services = [
    { id: 1,href:"/airtime", name: "Airtime", icon: <Smartphone />, color: "bg-blue-500", description: "Buy airtime for all networks" },
    { id: 2,href:"/data", name: "Data", icon: <Wifi />, color: "bg-purple-500", description: "Purchase data bundles" },
    { id: 3,href:"/bill", name: "Electricity", icon: <Zap />, color: "bg-yellow-500", description: "Pay electricity bills" },
    { id: 4,href:"/cable", name: "Cable TV", icon: <Tv />, color: "bg-red-500", description: "Cable TV subscriptions" },
    { id: 5,href:"/#", name: "Transfer", icon: <CreditCard />, color: "bg-green-500", description: "Bank transfers" },
    { id: 6,href:"/transaction", name: "Transactions", icon: <Home />, color: "bg-indigo-500", description: "View transactions" },
  ];

  const transactions = [
    { id: 1, type: "Airtime", amount: "₦2,000", date: "10 Jan", status: "Completed" },
    { id: 2, type: "Data", amount: "₦5,000", date: "9 Jan", status: "Completed" },
    { id: 3, type: "Electricity", amount: "₦15,000", date: "8 Jan", status: "Pending" },
    { id: 4, type: "Cable TV", amount: "₦8,500", date: "7 Jan", status: "Completed" },
  ];

  return (
    <main className="flex-1 overflow-y-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Account Balance Card */}
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-r from-gray-900 via-slate-800 to-indigo-900 rounded-2xl p-6 text-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-blue-200">Total Balance</p>
                <h1 className="text-4xl font-bold mt-2">{formatBalance(accountData.balance)}</h1>
                <p className="text-blue-200 text-sm mt-2">Last updated: {accountData.lastUpdated}</p>
              </div>
              <div className="bg-white/20 p-3 rounded-xl">
                <CreditCard size={24} />
              </div>
            </div>
            
            <div className="mt-8 relative">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/10 p-4 rounded-xl">
                  <p className="text-blue-200 text-sm">Account Name</p>
                  <p className="font-semibold">{accountData.accountName}</p>
                </div>
                <div className="bg-white/10 p-4 rounded-xl">
                  <p className="text-blue-200 text-sm">Account Number</p>
                  <p className="font-semibold">{accountData.accountNumber}</p>
                </div>
                <div className="bg-white/10 p-4 rounded-xl">
                  <p className="text-blue-200 text-sm">Bank Name</p>
                  <p className="font-semibold">{accountData.bankName}</p>
                </div>
              </div>
              
              {/* Generate Account Button */}
              {isBankDetails&&
              <button
                onClick={() => setShowPopup(true)}
                className="mt-4 ml-4 bg-red-500 hover:bg-red-300 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-all duration-200"
              >
                <Plus size={18} />
                <span className="text-sm font-medium">Generate Account</span>
              </button>
            }

            </div>
          </div>

          {/* Services Grid */}
          <div className="mt-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Available Services</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {services.map((service) => (
                <div 
                onClick={()=>navigator(service.href)}
                  key={service.id}
                  className="bg-white p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-200 cursor-pointer"
                >
                  <div className={`w-12 h-12 ${service.color} rounded-lg flex items-center justify-center mb-3 mx-auto`}>
                    <div className="text-white">
                      {service.icon}
                    </div>
                  </div>
                  <p className="text-center font-medium text-gray-800">{service.name}</p>
                  <p className="text-center text-xs text-gray-600 mt-1">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-800">Recent Transactions</h3>
              <a href="#" className="text-blue-600 text-sm font-medium">View All</a>
            </div>
            
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className={`w-10 h-10 rounded-lg ${
                      transaction.type === 'Airtime' ? 'bg-blue-100' :
                      transaction.type === 'Data' ? 'bg-purple-100' :
                      transaction.type === 'Electricity' ? 'bg-yellow-100' : 'bg-red-100'
                    } flex items-center justify-center`}>
                      {transaction.type === 'Airtime' && <Smartphone size={18} className="text-blue-600" />}
                      {transaction.type === 'Data' && <Wifi size={18} className="text-purple-600" />}
                      {transaction.type === 'Electricity' && <Zap size={18} className="text-yellow-600" />}
                      {transaction.type === 'Cable TV' && <Tv size={18} className="text-red-600" />}
                    </div>
                    <div className="ml-3">
                      <p className="font-medium text-gray-800">{transaction.type}</p>
                      <p className="text-sm text-gray-600">{transaction.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-800">{transaction.amount}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      transaction.status === 'Completed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {transaction.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200">
              <button className="w-full py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors duration-200">
                Make New Payment
              </button>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="mt-6 bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl p-6 text-white">
            <h4 className="font-semibold mb-4">Monthly Summary</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Total Spent</span>
                <span className="font-bold">₦32,500</span>
              </div>
              <div className="flex justify-between">
                <span>Transactions</span>
                <span className="font-bold">24</span>
              </div>
              <div className="flex justify-between">
                <span>Success Rate</span>
                <span className="font-bold">98.5%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popup Modal for Account Generation */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">Generate Account</h2>
                <button
                  onClick={() => setShowPopup(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-1">Fill in the details to generate a new account</p>
            </div>
            
            <form onSubmit={handleGenerateAccount} className="p-6 space-y-4">
              {/* Email Field */}
              
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>
              
              {/* Phone Number Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  placeholder="08123456789"
                />
              </div>
              
              {/* Bank Code Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bank Code *</label>
                <input
                  disabled
                  type="text"
                  name="bankCode"
                  value={formData.bankCode[0]}
                  onChange={handleBankCodeChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  placeholder="20867"
                />
                <p className="text-xs text-gray-500 mt-1">Default: 20867</p>
              </div>
              
              {/* Account Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  name="accountType"
                  value={formData.accountType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                >
                  <option value="static">Static</option>
                </select>
              </div>
              
              {/* ID Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ID Type</label>
                <select
                  name="id_type"
                  value={formData.id_type}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                >
                  <option value="nin">NIN</option>
                </select>
              </div>
              
              {/* ID Number Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ID Number *</label>
                <input
                  type="text"
                  name="id_number"
                  value={formData.id_number}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  placeholder="12345678901"
                />
              </div>
              
              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}
              
              {/* Form Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPopup(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
                >
                  {isGenerating ? 'Generating...' : 'Generate Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default MainContent;