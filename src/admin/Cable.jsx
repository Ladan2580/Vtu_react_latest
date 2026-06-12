import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Tv, Monitor, Film, Radio, Plus, Edit, Trash2, 
  Save, X, ChevronDown, ChevronUp, MoreVertical, 
  Package, Clock, DollarSign, Grid, Layout, 
  CreditCard, Calendar, Star, Users, Globe,
  Layers, Zap, Wifi, Smartphone, Home,
  Box, Award, Heart, TrendingUp, AlertCircle, Loader
} from 'lucide-react';

// API Configuration
const back_end_url = import.meta.env.VITE_BACK_END_URL

const API_BASE_URL = back_end_url + '/cable';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const CableAdminDashboard = () => {
  const [providers, setProviders] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [isAddingProvider, setIsAddingProvider] = useState(false);
  const [isAddingPlan, setIsAddingPlan] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [expandedSections, setExpandedSections] = useState({ 
    premium: true, 
    compact: true, 
    value: true, 
    basic: true 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  
  const [newProvider, setNewProvider] = useState({ 
    name: '', 
    icon: 'tv', 
    color: 'from-orange-400 to-red-500',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-800',
    iconBg: 'bg-orange-100',
    description: '',
    subscribers: ''
  });
  
  const [newPlan, setNewPlan] = useState({ 
    planId: '',
    name: '',
    price: '', 
    channels: '',
    quality: 'HD',
    screens: '1 device',
    validity: '30 days',
    popular: false,
    category: 'compact',
    features: []
  });

  const [featureInput, setFeatureInput] = useState('');

  // Fetch providers on component mount
  useEffect(() => {
    fetchProviders();
  }, []);

  const fetchProviders = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(API_BASE_URL + '/providers', { withCredentials: true });
      setProviders(response.data);
      if (response.data.length > 0 && !selectedProvider) {
        setSelectedProvider(response.data[0].id);
      }
    } catch (err) {
      console.error('Error fetching providers:', err);
      setError('Failed to connect to server. Please make sure the backend is running on port 8001.');
    } finally {
      setLoading(false);
    }
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const getIconComponent = (iconName, className = "w-5 h-5") => {
    switch (iconName) {
      case 'tv': return <Tv className={className} />;
      case 'monitor': return <Monitor className={className} />;
      case 'film': return <Film className={className} />;
      case 'radio': return <Radio className={className} />;
      default: return <Tv className={className} />;
    }
  };

  const getProviderStyle = (providerId) => {
    const provider = providers.find(p => p.id === providerId);
    return {
      bg: provider?.bg || 'bg-blue-50',
      border: provider?.border || 'border-blue-200',
      text: provider?.text || 'text-blue-800',
      iconBg: provider?.iconBg || 'bg-blue-100',
      gradient: provider?.color || 'from-blue-400 to-blue-500'
    };
  };

  const handleAddProvider = async () => {
    if (!newProvider.name.trim()) {
      setError('Please enter a provider name');
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const response = await api.post(API_BASE_URL + '/providers', newProvider, { withCredentials: true });
      setProviders([...providers, response.data]);
      setNewProvider({ 
        name: '', 
        icon: 'tv', 
        color: 'from-orange-400 to-red-500',
        bg: 'bg-orange-50',
        border: 'border-orange-200',
        text: 'text-orange-800',
        iconBg: 'bg-orange-100',
        description: '',
        subscribers: ''
      });
      setIsAddingProvider(false);
      showSuccess('Provider added successfully!');
    } catch (err) {
      console.error('Error adding provider:', err);
      setError(err.response?.data?.detail || 'Failed to add provider');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProvider = async (providerId) => {
    if (window.confirm('Are you sure you want to delete this provider and all its plans?')) {
      setLoading(true);
      setError(null);
      try {
        await api.delete(`/providers/${providerId}`, { withCredentials: true });
        const updatedProviders = providers.filter(p => p.id !== providerId);
        setProviders(updatedProviders);
        if (selectedProvider === providerId && updatedProviders.length > 0) {
          setSelectedProvider(updatedProviders[0].id);
        } else if (updatedProviders.length === 0) {
          setSelectedProvider('');
        }
        showSuccess('Provider deleted successfully!');
      } catch (err) {
        console.error('Error deleting provider:', err);
        setError(err.response?.data?.detail || 'Failed to delete provider');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleAddPlan = async () => {
    if (!newPlan.planId || !newPlan.name || !newPlan.price) {
      setError('Please fill in Plan ID, Name, and Price fields');
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const planData = {
        ...newPlan,
        price: parseInt(newPlan.price),
        features: newPlan.features || []
      };
      
      const response = await api.post(`/providers/${selectedProvider}/plans`, planData, { withCredentials: true });
      
      // Update providers state
      const updatedProviders = providers.map(provider => 
        provider.id === selectedProvider 
          ? { ...provider, plans: [...(provider.plans || []), response.data] }
          : provider
      );
      setProviders(updatedProviders);
      
      setNewPlan({ 
        planId: '',
        name: '', 
        price: '', 
        channels: '', 
        quality: 'HD', 
        screens: '1 device', 
        validity: '30 days', 
        popular: false, 
        category: 'compact', 
        features: [] 
      });
      setFeatureInput('');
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
      const response = await api.put(
        `/providers/${selectedProvider}/plans/${editingPlan.id}`,
        editingPlan,
        { withCredentials: true }
      );
      
      // Update providers state
      const updatedProviders = providers.map(provider => 
        provider.id === selectedProvider 
          ? { ...provider, plans: provider.plans.map(plan => 
              plan.id === editingPlan.id ? response.data : plan
            )}
          : provider
      );
      setProviders(updatedProviders);
      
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
        await api.delete(`/providers/${selectedProvider}/plans/${planId}`, { withCredentials: true });
        
        // Update providers state
        const updatedProviders = providers.map(provider => 
          provider.id === selectedProvider 
            ? { ...provider, plans: provider.plans.filter(plan => plan.id !== planId) }
            : provider
        );
        setProviders(updatedProviders);
        
        showSuccess('Plan deleted successfully!');
      } catch (err) {
        console.error('Error deleting plan:', err);
        setError(err.response?.data?.detail || 'Failed to delete plan');
      } finally {
        setLoading(false);
      }
    }
  };

  const addFeature = () => {
    if (featureInput.trim()) {
      setNewPlan({
        ...newPlan,
        features: [...newPlan.features, featureInput.trim()]
      });
      setFeatureInput('');
    }
  };

  const removeFeature = (index) => {
    setNewPlan({
      ...newPlan,
      features: newPlan.features.filter((_, i) => i !== index)
    });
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

  const currentProvider = providers.find(p => p.id === selectedProvider);
  const currentProviderStyle = getProviderStyle(selectedProvider);
  const groupedPlans = groupPlansByCategory(currentProvider?.plans || []);

  const categoryConfig = {
    premium: { icon: Award, label: 'Premium Plans', color: 'text-purple-600', bg: 'bg-purple-50', desc: 'Best value for money' },
    compact: { icon: Layers, label: 'Compact Plans', color: 'text-blue-600', bg: 'bg-blue-50', desc: 'Most popular choice' },
    value: { icon: Heart, label: 'Value Plans', color: 'text-green-600', bg: 'bg-green-50', desc: 'Great for families' },
    basic: { icon: Box, label: 'Basic Plans', color: 'text-orange-600', bg: 'bg-orange-50', desc: 'Essential entertainment' }
  };

  const iconOptions = [
    { value: 'tv', label: 'TV', icon: <Tv className="w-4 h-4" /> },
    { value: 'monitor', label: 'Monitor', icon: <Monitor className="w-4 h-4" /> },
    { value: 'film', label: 'Film', icon: <Film className="w-4 h-4" /> },
    { value: 'radio', label: 'Radio', icon: <Radio className="w-4 h-4" /> },
  ];

  const colorOptions = [
    { value: 'from-orange-400 to-red-500', label: 'Orange-Red', bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-800', iconBg: 'bg-orange-100' },
    { value: 'from-green-400 to-green-500', label: 'Green', bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', iconBg: 'bg-green-100' },
    { value: 'from-blue-400 to-blue-500', label: 'Blue', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', iconBg: 'bg-blue-100' },
    { value: 'from-purple-400 to-purple-500', label: 'Purple', bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-800', iconBg: 'bg-purple-100' },
    { value: 'from-yellow-400 to-yellow-500', label: 'Yellow', bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-800', iconBg: 'bg-yellow-100' },
    { value: 'from-red-400 to-red-500', label: 'Red', bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800', iconBg: 'bg-red-100' },
  ];

  if (loading && providers.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-orange-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading providers...</p>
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
            <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-purple-600 bg-clip-text text-transparent">
              Cable TV Admin Dashboard
            </h1>
            <p className="text-gray-600 mt-2">Manage subscription plans across all providers</p>
          </div>
          <button
            onClick={() => setIsAddingProvider(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-purple-600 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            <Plus className="w-5 h-5" />
            Add Provider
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

        {/* Providers Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
            <Globe className="w-5 h-5 text-orange-600" />
            TV Providers
          </h2>

          {/* Provider Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {providers.map((provider) => {
              const isSelected = selectedProvider === provider.id;
              return (
                <div
                  key={provider.id}
                  onClick={() => setSelectedProvider(provider.id)}
                  className={`group relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                    isSelected 
                      ? 'border-orange-500 shadow-lg scale-105 bg-white' 
                      : `${provider.bg} ${provider.border} hover:shadow-md hover:scale-102`
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2 rounded-lg ${provider.iconBg} transition-all duration-300 group-hover:scale-110`}>
                      {getIconComponent(provider.icon, "w-6 h-6")}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteProvider(provider.id);
                      }}
                      disabled={loading}
                      className="p-2 opacity-0 group-hover:opacity-100 hover:bg-red-100 rounded-full transition-all duration-200"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                  
                  <h3 className={`font-semibold text-lg ${provider.text}`}>{provider.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{provider.description}</p>
                  
                  <div className="mt-3 flex items-center gap-1">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{provider.subscribers} subscribers</span>
                  </div>
                  
                  {isSelected && (
                    <div className="absolute -top-2 -right-2 w-4 h-4 bg-orange-500 rounded-full border-2 border-white" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Add Provider Form */}
          {isAddingProvider && (
            <div className="mt-6 bg-gradient-to-r from-gray-50 to-white p-6 rounded-xl border border-gray-200 animate-fadeIn">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Plus className="w-4 h-4 text-green-600" />
                Add New Provider
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Provider Name"
                  value={newProvider.name}
                  onChange={(e) => setNewProvider({ ...newProvider, name: e.target.value })}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={newProvider.description}
                  onChange={(e) => setNewProvider({ ...newProvider, description: e.target.value })}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                />
                <input
                  type="text"
                  placeholder="Subscribers (e.g., 1.5M+)"
                  value={newProvider.subscribers}
                  onChange={(e) => setNewProvider({ ...newProvider, subscribers: e.target.value })}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                />
                <select
                  value={newProvider.icon}
                  onChange={(e) => setNewProvider({ ...newProvider, icon: e.target.value })}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                >
                  {iconOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <select
                  value={newProvider.color}
                  onChange={(e) => {
                    const selected = colorOptions.find(c => c.value === e.target.value);
                    setNewProvider({ 
                      ...newProvider, 
                      color: e.target.value,
                      bg: selected.bg,
                      border: selected.border,
                      text: selected.text,
                      iconBg: selected.iconBg
                    });
                  }}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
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
                  onClick={handleAddProvider}
                  disabled={loading}
                  className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Saving...' : 'Save Provider'}
                </button>
                <button
                  onClick={() => setIsAddingProvider(false)}
                  className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transform hover:scale-105 transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Subscription Plans Section */}
        {selectedProvider && currentProvider && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100">
            {/* Header with view toggle */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className={`p-3 rounded-xl ${currentProviderStyle.iconBg}`}>
                  {getIconComponent(currentProvider.icon, "w-6 h-6")}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {currentProvider.name} Plans
                  </h2>
                  <p className="text-sm text-gray-500">Manage all subscription packages</p>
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
                      <div>
                        <h3 className={`font-semibold ${categoryConfig[category]?.color || 'text-gray-700'}`}>
                          {categoryConfig[category]?.label || category}
                        </h3>
                        <p className="text-xs text-gray-500">{categoryConfig[category]?.desc}</p>
                      </div>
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
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {plans.map((plan) => (
                            <PlanCard
                              key={plan.id}
                              plan={plan}
                              providerStyle={currentProviderStyle}
                              onEdit={setEditingPlan}
                              onDelete={handleDeletePlan}
                              isEditing={editingPlan?.id === plan.id}
                              editingPlan={editingPlan}
                              onUpdate={handleUpdatePlan}
                              onCancelEdit={() => setEditingPlan(null)}
                              onEditingChange={setEditingPlan}
                              provider={currentProvider}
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
                              providerStyle={currentProviderStyle}
                              onEdit={setEditingPlan}
                              onDelete={handleDeletePlan}
                              isEditing={editingPlan?.id === plan.id}
                              editingPlan={editingPlan}
                              onUpdate={handleUpdatePlan}
                              onCancelEdit={() => setEditingPlan(null)}
                              onEditingChange={setEditingPlan}
                              provider={currentProvider}
                              loading={loading}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {(!currentProvider.plans || currentProvider.plans.length === 0) && (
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
                  Add New Plan for {currentProvider.name}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                  {/* Plan ID Field */}
                  <input
                    type="text"
                    placeholder="Plan ID (e.g., PLAN-001)"
                    value={newPlan.planId}
                    onChange={(e) => setNewPlan({ ...newPlan, planId: e.target.value })}
                    className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Plan Name"
                    value={newPlan.name}
                    onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
                    className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  />
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="number"
                      placeholder="Price"
                      value={newPlan.price}
                      onChange={(e) => setNewPlan({ ...newPlan, price: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Channels (e.g., 150+)"
                    value={newPlan.channels}
                    onChange={(e) => setNewPlan({ ...newPlan, channels: e.target.value })}
                    className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  />
                  <select
                    value={newPlan.quality}
                    onChange={(e) => setNewPlan({ ...newPlan, quality: e.target.value })}
                    className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  >
                    <option value="4K UHD">4K UHD</option>
                    <option value="Full HD">Full HD</option>
                    <option value="HD">HD</option>
                    <option value="SD">SD</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Screens (e.g., 3 devices)"
                    value={newPlan.screens}
                    onChange={(e) => setNewPlan({ ...newPlan, screens: e.target.value })}
                    className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Validity (e.g., 30 days)"
                    value={newPlan.validity}
                    onChange={(e) => setNewPlan({ ...newPlan, validity: e.target.value })}
                    className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  />
                  <select
                    value={newPlan.category}
                    onChange={(e) => setNewPlan({ ...newPlan, category: e.target.value })}
                    className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  >
                    <option value="premium">Premium</option>
                    <option value="compact">Compact</option>
                    <option value="value">Value</option>
                    <option value="basic">Basic</option>
                  </select>
                  <label className="flex items-center gap-2 px-4 py-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-all">
                    <input
                      type="checkbox"
                      checked={newPlan.popular}
                      onChange={(e) => setNewPlan({ ...newPlan, popular: e.target.checked })}
                      className="w-4 h-4 text-orange-600 rounded focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-600">Popular Choice</span>
                  </label>
                </div>

                {/* Features Input */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Features</label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={featureInput}
                      onChange={(e) => setFeatureInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addFeature()}
                      placeholder="Add a feature (e.g., All sports channels)"
                      className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    />
                    <button
                      onClick={addFeature}
                      className="px-4 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {newPlan.features.map((feature, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-sm"
                      >
                        {feature}
                        <button
                          onClick={() => removeFeature(index)}
                          className="hover:text-orange-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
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
const PlanCard = ({ plan, providerStyle, onEdit, onDelete, isEditing, editingPlan, onUpdate, onCancelEdit, onEditingChange, provider, loading }) => {
  if (isEditing) {
    return (
      <div className="bg-white rounded-xl border-2 border-orange-500 shadow-lg p-4">
        <div className="space-y-3">
          <input
            type="text"
            value={editingPlan.planId || ''}
            onChange={(e) => onEditingChange({ ...editingPlan, planId: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Plan ID"
          />
          <input
            type="text"
            value={editingPlan.name}
            onChange={(e) => onEditingChange({ ...editingPlan, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Plan Name"
          />
          <input
            type="number"
            value={editingPlan.price}
            onChange={(e) => onEditingChange({ ...editingPlan, price: parseInt(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Price"
          />
          <input
            type="text"
            value={editingPlan.channels || ''}
            onChange={(e) => onEditingChange({ ...editingPlan, channels: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Channels"
          />
          <select
            value={editingPlan.quality}
            onChange={(e) => onEditingChange({ ...editingPlan, quality: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="4K UHD">4K UHD</option>
            <option value="Full HD">Full HD</option>
            <option value="HD">HD</option>
            <option value="SD">SD</option>
          </select>
          <input
            type="text"
            value={editingPlan.screens || ''}
            onChange={(e) => onEditingChange({ ...editingPlan, screens: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Screens"
          />
          <input
            type="text"
            value={editingPlan.validity || ''}
            onChange={(e) => onEditingChange({ ...editingPlan, validity: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Validity"
          />
          <select
            value={editingPlan.category || 'compact'}
            onChange={(e) => onEditingChange({ ...editingPlan, category: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="premium">Premium</option>
            <option value="compact">Compact</option>
            <option value="value">Value</option>
            <option value="basic">Basic</option>
          </select>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={editingPlan.popular}
              onChange={(e) => onEditingChange({ ...editingPlan, popular: e.target.checked })}
              className="w-4 h-4 text-orange-600 rounded"
            />
            <span className="text-sm text-gray-600">Popular</span>
          </label>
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
    <div className={`group relative bg-white rounded-xl border ${providerStyle.border} hover:shadow-xl transition-all duration-300 overflow-hidden`}>
      {/* Gradient Header */}
      <div className={`h-2 bg-gradient-to-r ${plan.bg || providerStyle.gradient}`} />
      
      {plan.popular && (
        <div className="absolute top-3 right-3">
          <div className="flex items-center gap-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
            <Star className="w-3 h-3" />
            POPULAR
          </div>
        </div>
      )}

      <div className="p-5">
        {/* Plan ID Display */}
        {plan.planId && (
          <div className="mb-3">
            <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded-md text-gray-600">
              ID: {plan.planId}
            </span>
          </div>
        )}
        <h3 className="text-xl font-bold text-gray-800 mb-1">{plan.name}</h3>
        <p className="text-sm text-gray-500 mb-4">{provider?.name}</p>
        
        <div className="mb-4">
          <span className="text-3xl font-bold text-gray-800">₦{plan.price.toLocaleString()}</span>
          <span className="text-sm text-gray-500 ml-1">/{plan.validity?.toLowerCase() || 'month'}</span>
        </div>

        <div className="space-y-2 mb-4">
          {plan.channels && (
            <div className="flex items-center gap-2 text-gray-600">
              <Tv className="w-4 h-4" />
              <span className="text-sm">{plan.channels} channels</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-gray-600">
            <Monitor className="w-4 h-4" />
            <span className="text-sm">{plan.quality}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Users className="w-4 h-4" />
            <span className="text-sm">{plan.screens || 'Multiple devices'}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{plan.validity}</span>
          </div>
        </div>

        {/* Features */}
        {plan.features && plan.features.length > 0 && (
          <div className="mb-4">
            <p className="text-xs font-semibold text-gray-500 mb-2">FEATURES</p>
            <div className="flex flex-wrap gap-1">
              {plan.features.slice(0, 3).map((feature, idx) => (
                <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs">
                  {feature}
                </span>
              ))}
              {plan.features.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs">
                  +{plan.features.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
          <button
            onClick={() => onEdit(plan)}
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

// Plan List Item Component for List View
const PlanListItem = ({ plan, providerStyle, onEdit, onDelete, isEditing, editingPlan, onUpdate, onCancelEdit, onEditingChange, provider, loading }) => {
  if (isEditing) {
    return (
      <div className="bg-white rounded-xl border-2 border-orange-500 shadow-lg p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-8 gap-4">
          <input
            type="text"
            value={editingPlan.planId || ''}
            onChange={(e) => onEditingChange({ ...editingPlan, planId: e.target.value })}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Plan ID"
          />
          <input
            type="text"
            value={editingPlan.name}
            onChange={(e) => onEditingChange({ ...editingPlan, name: e.target.value })}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Name"
          />
          <input
            type="number"
            value={editingPlan.price}
            onChange={(e) => onEditingChange({ ...editingPlan, price: parseInt(e.target.value) })}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Price"
          />
          <input
            type="text"
            value={editingPlan.channels || ''}
            onChange={(e) => onEditingChange({ ...editingPlan, channels: e.target.value })}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Channels"
          />
          <input
            type="text"
            value={editingPlan.quality}
            onChange={(e) => onEditingChange({ ...editingPlan, quality: e.target.value })}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Quality"
          />
          <input
            type="text"
            value={editingPlan.validity || ''}
            onChange={(e) => onEditingChange({ ...editingPlan, validity: e.target.value })}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Validity"
          />
          <label className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg">
            <input
              type="checkbox"
              checked={editingPlan.popular}
              onChange={(e) => onEditingChange({ ...editingPlan, popular: e.target.checked })}
              className="w-4 h-4 text-orange-600 rounded"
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
    <div className={`group bg-white rounded-xl border ${providerStyle.border} hover:shadow-lg transition-all duration-300 p-4`}>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
          {/* Plan ID Display */}
          <div>
            <p className="text-sm text-gray-500 lg:hidden">Plan ID</p>
            {plan.planId && (
              <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded-md text-gray-600">
                {plan.planId}
              </span>
            )}
          </div>
          <div>
            <p className="text-sm text-gray-500 lg:hidden">Plan Name</p>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-800">{plan.name}</span>
              {plan.popular && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs rounded-full">
                  <Star className="w-3 h-3" />
                  Popular
                </span>
              )}
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500 lg:hidden">Price</p>
            <span className="font-bold text-gray-800">₦{plan.price.toLocaleString()}</span>
            <span className="text-xs text-gray-500 ml-1">/{plan.validity?.toLowerCase() || 'mo'}</span>
          </div>
          <div>
            <p className="text-sm text-gray-500 lg:hidden">Channels</p>
            <span>{plan.channels || 'N/A'}</span>
          </div>
          <div>
            <p className="text-sm text-gray-500 lg:hidden">Quality</p>
            <span>{plan.quality}</span>
          </div>
          <div>
            <p className="text-sm text-gray-500 lg:hidden">Screens</p>
            <span>{plan.screens || 'N/A'}</span>
          </div>
          <div>
            <p className="text-sm text-gray-500 lg:hidden">Validity</p>
            <span>{plan.validity}</span>
          </div>
        </div>
        
        <div className="flex gap-2 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(plan)}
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

export default CableAdminDashboard;