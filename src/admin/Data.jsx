import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Zap, Wifi, Smartphone, Radio, Plus, Edit, Trash2, 
  Save, X, ChevronDown, ChevronUp, MoreVertical, 
  Database, Clock, DollarSign, Grid, Layout, 
  CreditCard, Calendar, HardDrive, Package, AlertCircle, Loader
} from 'lucide-react';

// API Configuration
const back_end_url= import.meta.env.VITE_BACK_END_URL

const API_BASE_URL = back_end_url+'/data/';
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const AdminDashboard = () => {
  const [networks, setNetworks] = useState([]);
  const [selectedNetwork, setSelectedNetwork] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [isAddingNetwork, setIsAddingNetwork] = useState(false);
  const [isAddingPlan, setIsAddingPlan] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [expandedSections, setExpandedSections] = useState({ daily: true, weekly: true, monthly: true });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  
  const [newNetwork, setNewNetwork] = useState({ 
    id: '',
    name: '', 
    icon: 'zap', 
    color: 'from-blue-400 to-blue-500',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-800',
    iconBg: 'bg-blue-100'
  });
  
  const [newPlan, setNewPlan] = useState({ 
    id: '',
    amount: '', 
    data: '', 
    validity: '',
    popular: false,
    category: 'monthly'
  });

  // Prevent backspace from navigating back
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Only handle if we're editing a plan or adding a plan
      if (isAddingPlan || editingPlan) {
        // Check if the active element is an input or textarea
        const activeElement = document.activeElement;
        const isInputFocused = activeElement.tagName === 'INPUT' || 
                               activeElement.tagName === 'TEXTAREA' || 
                               activeElement.isContentEditable;
        
        // If backspace is pressed and no input is focused, prevent default
        if (e.key === 'Backspace' && !isInputFocused) {
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAddingPlan, editingPlan]);

  // Fetch networks on component mount
  useEffect(() => {
    fetchNetworks();
  }, []);

  const fetchNetworks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/networks', {withCredentials: true});
      setNetworks(response.data);
      if (response.data.length > 0 && !selectedNetwork) {
        setSelectedNetwork(response.data[0].id);
      }
    } catch (err) {
      console.error('Error fetching networks:', err);
      setError('Failed to connect to server. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const getIconComponent = (iconName, className = "w-5 h-5") => {
    switch(iconName) {
      case 'zap': return <Zap className={className} />;
      case 'wifi': return <Wifi className={className} />;
      case 'smartphone': return <Smartphone className={className} />;
      case 'radio': return <Radio className={className} />;
      default: return <Zap className={className} />;
    }
  };

  const getNetworkStyle = (networkId) => {
    const network = networks.find(n => n.id === networkId);
    return {
      bg: network?.bg || 'bg-blue-50',
      border: network?.border || 'border-blue-200',
      text: network?.text || 'text-blue-800',
      iconBg: network?.iconBg || 'bg-blue-100',
      gradient: network?.color || 'from-blue-400 to-blue-500'
    };
  };

  const handleAddNetwork = async () => {
    if (!newNetwork.id.trim()) {
      setError('Please enter a network ID');
      return;
    }
    if (!newNetwork.name.trim()) {
      setError('Please enter a network name');
      return;
    }
    
    if (networks.some(n => n.id === newNetwork.id.trim())) {
      setError('Network ID already exists. Please use a unique ID.');
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const networkData = { ...newNetwork, id: newNetwork.id.trim(), name: newNetwork.name.trim(), plans: [] };
      const response = await api.post('/networks', networkData, {withCredentials: true});
      setNetworks([...networks, response.data]);
      setNewNetwork({ 
        id: '',
        name: '', 
        icon: 'zap', 
        color: 'from-blue-400 to-blue-500',
        bg: 'bg-blue-50',
        border: 'border-blue-200',
        text: 'text-blue-800',
        iconBg: 'bg-blue-100'
      });
      setIsAddingNetwork(false);
      showSuccess('Network added successfully!');
    } catch (err) {
      console.error('Error adding network:', err);
      setError(err.response?.data?.detail || 'Failed to add network');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNetwork = async (networkId) => {
    if (window.confirm('Are you sure you want to delete this network and all its plans?')) {
      setLoading(true);
      setError(null);
      try {
        await api.delete(`/networks/${networkId}`, {withCredentials: true});
        const updatedNetworks = networks.filter(n => n.id !== networkId);
        setNetworks(updatedNetworks);
        if (selectedNetwork === networkId && updatedNetworks.length > 0) {
          setSelectedNetwork(updatedNetworks[0].id);
        } else if (updatedNetworks.length === 0) {
          setSelectedNetwork('');
        }
        showSuccess('Network deleted successfully!');
      } catch (err) {
        console.error('Error deleting network:', err);
        setError(err.response?.data?.detail || 'Failed to delete network');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleAddPlan = async () => {
    if (!newPlan.id) {
      setError('Please enter a plan ID');
      return;
    }
    if (!newPlan.amount || !newPlan.data || !newPlan.validity) {
      setError('Please fill in all plan fields');
      return;
    }
    
    const currentNetwork = networks.find(n => n.id === selectedNetwork);
    if (currentNetwork?.plans?.some(p => p.id === parseInt(newPlan.id) || p.id === newPlan.id)) {
      setError('Plan ID already exists for this network. Please use a unique ID.');
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const planData = { 
        id: newPlan.id,
        amount: parseInt(newPlan.amount), 
        data: newPlan.data, 
        validity: newPlan.validity,
        popular: newPlan.popular,
        category: newPlan.category
      };
      
     const response = await api.post(
  `/networks/${selectedNetwork}/plans`,
  planData,
  { withCredentials: true }
);
      
      const updatedNetworks = networks.map(network => 
        network.id === selectedNetwork 
          ? { ...network, plans: [...(network.plans || []), response.data] }
          : network
      );
      setNetworks(updatedNetworks);
      
      setNewPlan({ id: '', amount: '', data: '', validity: '', popular: false, category: 'monthly' });
      setIsAddingPlan(false);
      showSuccess('Plan added successfully!');
    } catch (err) {
      console.error('Error adding plan:', err);
      setError(err.response?.data?.detail || 'Failed to add plan');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePlan = async () => {
    if (!editingPlan) return;
    
    setLoading(true);
    setError(null);
    try {
      const originalPlanId = editingPlan.originalId;
      
      const response = await api.put(
        `/networks/${selectedNetwork}/plans/${originalPlanId}`,
        editingPlan, {withCredentials: true}
      );
      
      const updatedNetworks = networks.map(network => 
        network.id === selectedNetwork 
          ? { ...network, plans: network.plans.map(plan => 
              plan.id === originalPlanId ? response.data : plan
            )}
          : network
      );
      setNetworks(updatedNetworks);
      
      setEditingPlan(null);
      showSuccess('Plan updated successfully!');
    } catch (err) {
      console.error('Error updating plan:', err);
      setError(err.response?.data?.detail || 'Failed to update plan');
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePlan = async (planId) => {
    if (window.confirm('Are you sure you want to delete this plan?')) {
      setLoading(true);
      setError(null);
      try {
        await api.delete(`/networks/${selectedNetwork}/plans/${planId}`, {withCredentials: true});
        
        const updatedNetworks = networks.map(network => 
          network.id === selectedNetwork 
            ? { ...network, plans: network.plans.filter(plan => plan.id !== planId) }
            : network
        );
        setNetworks(updatedNetworks);
        
        showSuccess('Plan deleted successfully!');
      } catch (err) {
        console.error('Error deleting plan:', err);
        setError(err.response?.data?.detail || 'Failed to delete plan');
      } finally {
        setLoading(false);
      }
    }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const groupPlansByCategory = (plans) => {
    if (!plans) return {};
    return plans.reduce((acc, plan) => {
      if (!acc[plan.category]) {
        acc[plan.category] = [];
      }
      acc[plan.category].push(plan);
      return acc;
    }, {});
  };

  const currentNetwork = networks.find(n => n.id === selectedNetwork);
  const currentNetworkStyle = getNetworkStyle(selectedNetwork);
  const groupedPlans = groupPlansByCategory(currentNetwork?.plans || []);

  const categoryConfig = {
    daily: { icon: Calendar, label: 'Daily Plans', color: 'text-blue-600', bg: 'bg-blue-50' },
    weekly: { icon: Clock, label: 'Weekly Plans', color: 'text-green-600', bg: 'bg-green-50' },
    monthly: { icon: Package, label: 'Monthly Plans', color: 'text-purple-600', bg: 'bg-purple-50' }
  };

  const colorOptions = [
    { value: 'from-yellow-400 to-yellow-500', label: 'Yellow', bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-800', iconBg: 'bg-yellow-100' },
    { value: 'from-red-400 to-red-500', label: 'Red', bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800', iconBg: 'bg-red-100' },
    { value: 'from-green-400 to-green-500', label: 'Green', bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', iconBg: 'bg-green-100' },
    { value: 'from-purple-400 to-purple-500', label: 'Purple', bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-800', iconBg: 'bg-purple-100' },
    { value: 'from-blue-400 to-blue-500', label: 'Blue', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', iconBg: 'bg-blue-100' },
    { value: 'from-indigo-400 to-indigo-500', label: 'Indigo', bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-800', iconBg: 'bg-indigo-100' },
  ];

  const iconOptions = [
    { value: 'zap', label: 'Zap', icon: <Zap className="w-4 h-4" /> },
    { value: 'wifi', label: 'Wifi', icon: <Wifi className="w-4 h-4" /> },
    { value: 'smartphone', label: 'Smartphone', icon: <Smartphone className="w-4 h-4" /> },
    { value: 'radio', label: 'Radio', icon: <Radio className="w-4 h-4" /> },
  ];

  if (loading && networks.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading networks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Network Plans Admin
            </h1>
            <p className="text-gray-600 mt-2">Manage your data plans across all networks</p>
          </div>
          <button
            onClick={() => setIsAddingNetwork(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            <Plus className="w-5 h-5" />
            Add Network
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="text-red-700 flex-1">{error}</p>
            <button onClick={() => setError(null)} className="text-red-600 hover:text-red-800">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Success Alert */}
        {successMessage && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
            <div className="w-5 h-5 text-green-600">✓</div>
            <p className="text-green-700 flex-1">{successMessage}</p>
            <button onClick={() => setSuccessMessage(null)} className="text-green-600 hover:text-green-800">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Networks Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
            <Grid className="w-5 h-5 text-blue-600" />
            Networks
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {networks.map((network) => {
              const isSelected = selectedNetwork === network.id;
              return (
                <div
                  key={network.id}
                  onClick={() => setSelectedNetwork(network.id)}
                  className={`group relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                    isSelected 
                      ? 'border-blue-500 shadow-lg scale-105 bg-white' 
                      : `${network.bg} ${network.border} hover:shadow-md hover:scale-102`
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${network.iconBg} transition-all duration-300 group-hover:scale-110`}>
                        {getIconComponent(network.icon)}
                      </div>
                      <div>
                        <span className={`font-semibold ${network.text}`}>{network.name}</span>
                        <span className="block text-xs text-gray-500">ID: {network.id}</span>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteNetwork(network.id);
                      }}
                      disabled={loading}
                      className="p-2 opacity-0 group-hover:opacity-100 hover:bg-red-100 rounded-full transition-all duration-200 disabled:opacity-50"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                  {isSelected && (
                    <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-500 rounded-full border-2 border-white" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Add Network Form */}
          {isAddingNetwork && (
            <div className="mt-6 bg-gradient-to-r from-gray-50 to-white p-6 rounded-xl border border-gray-200 animate-fadeIn">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Plus className="w-4 h-4 text-green-600" />
                Add New Network
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Network ID (e.g., mtn, glo, airtel)"
                  value={newNetwork.id}
                  onChange={(e) => setNewNetwork({ ...newNetwork, id: e.target.value.toLowerCase().replace(/\s+/g, '') })}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <input
                  type="text"
                  placeholder="Network Name (e.g., MTN, Glo, Airtel)"
                  value={newNetwork.name}
                  onChange={(e) => setNewNetwork({ ...newNetwork, name: e.target.value })}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <select
                  value={newNetwork.icon}
                  onChange={(e) => setNewNetwork({ ...newNetwork, icon: e.target.value })}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  {iconOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <select
                  value={newNetwork.color}
                  onChange={(e) => {
                    const selected = colorOptions.find(c => c.value === e.target.value);
                    setNewNetwork({ 
                      ...newNetwork, 
                      color: e.target.value,
                      bg: selected.bg,
                      border: selected.border,
                      text: selected.text,
                      iconBg: selected.iconBg
                    });
                  }}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  {colorOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleAddNetwork}
                  disabled={loading}
                  className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Saving...' : 'Save Network'}
                </button>
                <button
                  onClick={() => setIsAddingNetwork(false)}
                  className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transform hover:scale-105 transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Data Plans Section */}
        {selectedNetwork && currentNetwork && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100">
            {/* Header with view toggle */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className={`p-3 rounded-xl ${currentNetworkStyle.iconBg}`}>
                  {getIconComponent(currentNetwork.icon, "w-6 h-6")}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {currentNetwork.name} Data Plans
                  </h2>
                  <p className="text-sm text-gray-500">Network ID: {currentNetwork.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-gray-100 p-1 rounded-xl">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all ${
                      viewMode === 'grid' ? 'bg-white shadow-md' : 'hover:bg-gray-200'
                    }`}
                  >
                    <Grid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all ${
                      viewMode === 'list' ? 'bg-white shadow-md' : 'hover:bg-gray-200'
                    }`}
                  >
                    <Layout className="w-5 h-5" />
                  </button>
                </div>
                <button
                  onClick={() => setIsAddingPlan(true)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  <Plus className="w-4 h-4" />
                  Add Plan
                </button>
              </div>
            </div>

            {/* Plans Display */}
            <div className="space-y-6">
              {Object.entries(groupedPlans).map(([category, plans]) => (
                <div key={category} className="border border-gray-100 rounded-xl overflow-hidden">
                  {/* Category Header */}
                  <div
                    onClick={() => toggleSection(category)}
                    className={`flex items-center justify-between p-4 cursor-pointer ${categoryConfig[category]?.bg || 'bg-gray-50'}`}
                  >
                    <div className="flex items-center gap-3">
                      {categoryConfig[category] && React.createElement(categoryConfig[category].icon, { 
                        className: `w-5 h-5 ${categoryConfig[category].color}` 
                      })}
                      <h3 className={`font-semibold ${categoryConfig[category]?.color || 'text-gray-700'}`}>
                        {categoryConfig[category]?.label || category}
                      </h3>
                      <span className="px-2 py-1 bg-white rounded-full text-xs text-gray-600">
                        {plans.length} plans
                      </span>
                    </div>
                    {expandedSections[category] ? 
                      <ChevronUp className="w-5 h-5 text-gray-500" /> : 
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    }
                  </div>

                  {/* Plans Grid/List */}
                  {expandedSections[category] && (
                    <div className="p-4">
                      {viewMode === 'grid' ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                          {plans.map((plan) => (
                            <PlanCard
                              key={plan.id}
                              plan={plan}
                              networkStyle={currentNetworkStyle}
                              onEdit={setEditingPlan}
                              onDelete={handleDeletePlan}
                              isEditing={editingPlan?.id === plan.id}
                              editingPlan={editingPlan}
                              onUpdate={handleUpdatePlan}
                              onCancelEdit={() => setEditingPlan(null)}
                              onEditingChange={setEditingPlan}
                              loading={loading}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {plans.map((plan) => (
                            <PlanListItem
                              key={plan.id}
                              plan={plan}
                              networkStyle={currentNetworkStyle}
                              onEdit={setEditingPlan}
                              onDelete={handleDeletePlan}
                              isEditing={editingPlan?.id === plan.id}
                              editingPlan={editingPlan}
                              onUpdate={handleUpdatePlan}
                              onCancelEdit={() => setEditingPlan(null)}
                              onEditingChange={setEditingPlan}
                              loading={loading}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {(!currentNetwork.plans || currentNetwork.plans.length === 0) && (
                <div className="text-center py-12">
                  <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No plans yet. Click "Add Plan" to create one.</p>
                </div>
              )}
            </div>

            {/* Add Plan Form */}
            {isAddingPlan && (
              <div className="mt-6 bg-gradient-to-r from-gray-50 to-white p-6 rounded-xl border border-gray-200 animate-fadeIn">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-green-600" />
                  Add New Plan for {currentNetwork.name}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Plan ID (e.g., 1, daily_001)"
                    value={newPlan.id}
                    onChange={(e) => setNewPlan({ ...newPlan, id: e.target.value })}
                    className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="number"
                      placeholder="Amount"
                      value={newPlan.amount}
                      onChange={(e) => setNewPlan({ ...newPlan, amount: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="relative">
                    <HardDrive className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Data (e.g., 500MB)"
                      value={newPlan.data}
                      onChange={(e) => setNewPlan({ ...newPlan, data: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Validity (e.g., 30 days)"
                      value={newPlan.validity}
                      onChange={(e) => setNewPlan({ ...newPlan, validity: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <select
                    value={newPlan.category}
                    onChange={(e) => setNewPlan({ ...newPlan, category: e.target.value })}
                    className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                  <label className="flex items-center gap-2 px-4 py-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-all">
                    <input
                      type="checkbox"
                      checked={newPlan.popular}
                      onChange={(e) => setNewPlan({ ...newPlan, popular: e.target.checked })}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-600">Popular</span>
                  </label>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleAddPlan}
                    disabled={loading}
                    className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Saving...' : 'Save Plan'}
                  </button>
                  <button
                    onClick={() => setIsAddingPlan(false)}
                    className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transform hover:scale-105 transition-all duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .hover\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
};

// Plan Card Component for Grid View
const PlanCard = ({ plan, networkStyle, onEdit, onDelete, isEditing, editingPlan, onUpdate, onCancelEdit, onEditingChange, loading }) => {
  if (isEditing) {
    return (
      <div className="bg-white rounded-xl border-2 border-blue-500 shadow-lg p-4">
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Plan ID</label>
            <input
              type="text"
              value={editingPlan.id}
              onChange={(e) => onEditingChange({ ...editingPlan, id: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Plan ID"
              autoFocus
            />
          </div>
          
          <input
            type="number"
            value={editingPlan.amount}
            onChange={(e) => onEditingChange({ ...editingPlan, amount: parseInt(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Amount"
          />
          <input
            type="text"
            value={editingPlan.data}
            onChange={(e) => onEditingChange({ ...editingPlan, data: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Data"
          />
          <input
            type="text"
            value={editingPlan.validity}
            onChange={(e) => onEditingChange({ ...editingPlan, validity: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Validity"
          />
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={editingPlan.popular}
              onChange={(e) => onEditingChange({ ...editingPlan, popular: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm text-gray-600">Popular</span>
          </label>
          <select
            value={editingPlan.category}
            onChange={(e) => onEditingChange({ ...editingPlan, category: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
          <div className="flex gap-2 pt-2">
            <button
              onClick={onUpdate}
              disabled={loading}
              className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={onCancelEdit}
              className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`group relative bg-white rounded-xl border ${networkStyle.border} hover:shadow-xl transition-all duration-300 overflow-hidden`}>
      {plan.popular && (
        <div className="absolute top-0 right-0">
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs font-bold px-3 py-1 transform rotate-45 translate-x-6 translate-y-2 shadow-lg">
            POPULAR
          </div>
        </div>
      )}
      <div className={`h-2 bg-gradient-to-r ${networkStyle.gradient}`} />
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-3xl font-bold text-gray-800">₦{plan.amount}</span>
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => {
                const planToEdit = { ...plan, originalId: plan.id };
                onEdit(planToEdit);
              }}
              className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <Edit className="w-4 h-4 text-blue-600" />
            </button>
            <button
              onClick={() => onDelete(plan.id)}
              className="p-2 hover:bg-red-100 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4 text-red-600" />
            </button>
          </div>
        </div>
        <div className="text-xs text-gray-400 mb-3">ID: {plan.id}</div>
        
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-gray-600">
            <Database className="w-4 h-4" />
            <span className="text-sm font-medium">{plan.data}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{plan.validity}</span>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <span className={`text-xs px-2 py-1 rounded-full ${networkStyle.bg} ${networkStyle.text}`}>
            {plan.category}
          </span>
        </div>
      </div>
    </div>
  );
};

// Plan List Item Component for List View
const PlanListItem = ({ plan, networkStyle, onEdit, onDelete, isEditing, editingPlan, onUpdate, onCancelEdit, onEditingChange, loading }) => {
  if (isEditing) {
    return (
      <div className="bg-white rounded-xl border-2 border-blue-500 shadow-lg p-4">
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Plan ID</label>
            <input
              type="text"
              value={editingPlan.id}
              onChange={(e) => onEditingChange({ ...editingPlan, id: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Plan ID"
              autoFocus
            />
          </div>
          <input
            type="number"
            value={editingPlan.amount}
            onChange={(e) => onEditingChange({ ...editingPlan, amount: parseInt(e.target.value) })}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Amount"
          />
          <input
            type="text"
            value={editingPlan.data}
            onChange={(e) => onEditingChange({ ...editingPlan, data: e.target.value })}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Data"
          />
          <input
            type="text"
            value={editingPlan.validity}
            onChange={(e) => onEditingChange({ ...editingPlan, validity: e.target.value })}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Validity"
          />
          <select
            value={editingPlan.category}
            onChange={(e) => onEditingChange({ ...editingPlan, category: e.target.value })}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
          <label className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg">
            <input
              type="checkbox"
              checked={editingPlan.popular}
              onChange={(e) => onEditingChange({ ...editingPlan, popular: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm text-gray-600">Popular</span>
          </label>
          <div className="flex gap-2">
            <button
              onClick={onUpdate}
              disabled={loading}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={onCancelEdit}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`group bg-white rounded-xl border ${networkStyle.border} hover:shadow-lg transition-all duration-300 p-4`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-6 flex-wrap">
          <div className="text-xs text-gray-400 min-w-[60px]">ID: {plan.id}</div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-gray-400" />
            <span className="text-xl font-bold text-gray-800">₦{plan.amount}</span>
          </div>
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-gray-400" />
            <span className="font-medium">{plan.data}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <span>{plan.validity}</span>
          </div>
          {plan.popular && (
            <span className="px-2 py-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs font-bold rounded-full">
              POPULAR
            </span>
          )}
          <span className={`text-xs px-2 py-1 rounded-full ${networkStyle.bg} ${networkStyle.text}`}>
            {plan.category}
          </span>
        </div>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => {
              const planToEdit = { ...plan, originalId: plan.id };
              onEdit(planToEdit);
            }}
            className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
          >
            <Edit className="w-4 h-4 text-blue-600" />
          </button>
          <button
            onClick={() => onDelete(plan.id)}
            className="p-2 hover:bg-red-100 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4 text-red-600" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;