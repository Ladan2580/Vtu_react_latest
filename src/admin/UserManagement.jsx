import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { 
  Users, Search, Plus, Edit, Trash2, ChevronLeft, ChevronRight,
  CheckCircle, XCircle, Mail, Calendar, UserCircle, Shield, X,
  AlertCircle, RefreshCw, DollarSign, TrendingUp, TrendingDown,
  Wallet, ArrowUpDown, Lock, User
} from 'lucide-react';

const back_end_url = import.meta.env.VITE_BACK_END_URL

const API_BASE_URL = back_end_url + '/api';

// Configure axios defaults
axios.defaults.withCredentials = true;

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [transactionAmount, setTransactionAmount] = useState('');
  const [transactionType, setTransactionType] = useState('credit');
  const [transactionNote, setTransactionNote] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user',
    status: 'active',
    initialBalance: 0,
  });
  const [formError, setFormError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [sortOrder, setSortOrder] = useState('desc');
  const [showPassword, setShowPassword] = useState(false);

  const itemsPerPage = 5;

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.get(`${API_BASE_URL}/users`, {
        withCredentials: true
      });
      const sortedUsers = [...response.data].sort((a, b) => b.balance - a.balance);
      setUsers(sortedUsers);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    let filtered = [...users];
    
    if (searchTerm) {
      filtered = filtered.filter(user =>
        (user.username && user.username.toLowerCase().includes(searchTerm.toLowerCase())) ||
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter);
    }
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(user => user.status === statusFilter);
    }
    
    filtered.sort((a, b) => {
      if (sortOrder === 'desc') {
        return b.balance - a.balance;
      } else {
        return a.balance - b.balance;
      }
    });
    
    setFilteredUsers(filtered);
    setCurrentPage(1);
  }, [users, searchTerm, roleFilter, statusFilter, sortOrder]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const openModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        username: user.username || '',
        name: user.name,
        email: user.email,
        password: '',
        confirmPassword: '',
        role: user.role,
        status: user.status,
        initialBalance: user.balance,
      });
    } else {
      setEditingUser(null);
      setFormData({
        username: '',
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'user',
        status: 'active',
        initialBalance: 0,
      });
    }
    setIsModalOpen(true);
  };

  const validateForm = () => {
    if (!editingUser) {
      // New user validation
      if (!formData.username.trim()) {
        setFormError('Username is required');
        return false;
      }
      if (formData.username.length < 3) {
        setFormError('Username must be at least 3 characters long');
        return false;
      }
      if (!formData.password) {
        setFormError('Password is required');
        return false;
      }
      if (formData.password.length < 6) {
        setFormError('Password must be at least 6 characters long');
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        setFormError('Passwords do not match');
        return false;
      }
    }
    
    if (!formData.name.trim()) {
      setFormError('Name is required');
      return false;
    }
    
    if (!formData.email.trim()) {
      setFormError('Email is required');
      return false;
    }
    
    if (!formData.email.includes('@')) {
      setFormError('Please enter a valid email address');
      return false;
    }
    
    return true;
  };

  const saveUser = async () => {
    setFormError(null);
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      let response;
      if (editingUser) {
        // Update user - don't send password if not changed
        const updateData = {
          username: formData.username,
          name: formData.name,
          email: formData.email,
          role: formData.role,
          status: formData.status,
        };
        
        // Only include password if it's provided (user wants to change it)
        if (formData.password) {
          if (formData.password.length < 6) {
            setFormError('Password must be at least 6 characters long');
            setIsSubmitting(false);
            return;
          }
          if (formData.password !== formData.confirmPassword) {
            setFormError('Passwords do not match');
            setIsSubmitting(false);
            return;
          }
          updateData.password = formData.password;
        }
        
        response = await axios.put(`${API_BASE_URL}/users/${editingUser.id}`, updateData, {
          withCredentials: true,
          headers: { 'Content-Type': 'application/json' }
        });
      } else {
        // Create new user
        response = await axios.post(`${API_BASE_URL}/users`, {
          username: formData.username,
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          status: formData.status,
          initial_balance: parseFloat(formData.initialBalance) || 0,
        }, {
          withCredentials: true,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      
      await fetchUsers();
      closeModal();
    } catch (err) {
      setFormError(err.response?.data?.detail || err.message || 'Failed to save user');
    } finally {
      setIsSubmitting(false);
    }
  };

  const processTransaction = async () => {
    const amount = parseFloat(transactionAmount);
    if (isNaN(amount) || amount <= 0) {
      setFormError('Please enter a valid positive amount');
      return;
    }

    setIsSubmitting(true);
    setFormError(null);
    
    try {
      await axios.patch(`${API_BASE_URL}/users/${selectedUser.id}/balance`, {
        amount: amount,
        type: transactionType,
        note: transactionNote,
      }, {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' }
      });
      
      await fetchUsers();
      closeTransactionModal();
    } catch (err) {
      setFormError(err.response?.data?.detail || err.message || 'Failed to process transaction');
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteUser = async () => {
    if (!deleteConfirmId) return;
    
    try {
      await axios.delete(`${API_BASE_URL}/users/${deleteConfirmId}`, {
        withCredentials: true
      });
      
      await fetchUsers();
      setDeleteConfirmId(null);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to delete user');
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
    setFormError(null);
    setShowPassword(false);
  };

  const closeTransactionModal = () => {
    setIsTransactionModalOpen(false);
    setSelectedUser(null);
    setTransactionAmount('');
    setTransactionNote('');
    setFormError(null);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const totalBalance = users.reduce((sum, user) => sum + user.balance, 0);
  const activeUsers = users.filter(u => u.status === 'active').length;

  const RoleBadge = ({ role }) => {
    const config = {
      admin: { icon: Shield, color: 'bg-purple-100 text-purple-800' },
      moderator: { icon: UserCircle, color: 'bg-blue-100 text-blue-800' },
      user: { icon: Users, color: 'bg-gray-100 text-gray-800' },
    };
    const { icon: Icon, color } = config[role] || config.user;
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
        <Icon size={12} />
        {role}
      </span>
    );
  };

  const StatusBadge = ({ status }) => {
    const config = {
      active: { icon: CheckCircle, color: 'bg-green-100 text-green-800' },
      inactive: { icon: XCircle, color: 'bg-red-100 text-red-800' },
      pending: { icon: AlertCircle, color: 'bg-yellow-100 text-yellow-800' },
    };
    const { icon: Icon, color } = config[status] || config.pending;
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
        <Icon size={12} />
        {status}
      </span>
    );
  };

  const BalanceDisplay = ({ balance }) => {
    const isPositive = balance >= 0;
    return (
      <div className={`flex items-center gap-1 font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        <Wallet size={14} />
        <span>${Math.abs(balance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        {!isPositive && <span className="text-xs">(overdrawn)</span>}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                User Management
              </h1>
              <p className="text-gray-500 mt-1">Manage users, wallets, and authentication</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={fetchUsers}
                className="p-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                title="Refresh"
              >
                <RefreshCw size={20} />
              </button>
              <button
                onClick={() => openModal()}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-medium hover:shadow-lg transition-all"
              >
                <Plus size={18} />
                Add User
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-xl">
                <Users size={20} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{users.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-xl">
                <CheckCircle size={20} className="text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Active Users</p>
                <p className="text-2xl font-bold text-gray-900">{activeUsers}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-xl">
                <Wallet size={20} className="text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Balance</p>
                <p className={`text-2xl font-bold ${totalBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search by username, name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>
            <div className="flex gap-3">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              >
                <option value="all">All Roles</option>
                <option value="admin">Admin</option>
                <option value="moderator">Moderator</option>
                <option value="user">User</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
              <button
                onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition bg-white"
              >
                <ArrowUpDown size={16} />
                <span className="text-sm">Balance: {sortOrder === 'desc' ? 'High → Low' : 'Low → High'}</span>
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 text-red-700 flex items-center gap-2">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Users Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : paginatedUsers.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              <Users size={48} className="mx-auto mb-3 text-gray-300" />
              <p>No users found</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">User</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Role</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                        Wallet Balance {sortOrder === 'desc' ? '↓' : '↑'}
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Joined</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Last Login</th>
                      <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedUsers.map((user) => (
                      <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                        <td className="px-6 py-4">
                          <div>
                            <div className="font-medium text-gray-900 flex items-center gap-2">
                              <User size={14} className="text-gray-400" />
                              {user.username && <span className="text-sm text-gray-500">@{user.username}</span>}
                              <span>{user.name}</span>
                            </div>
                            <div className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                              <Mail size={12} />
                              {user.email}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4"><RoleBadge role={user.role} /></td>
                        <td className="px-6 py-4"><StatusBadge status={user.status} /></td>
                        <td className="px-6 py-4"><BalanceDisplay balance={user.balance} /></td>
                        <td className="px-6 py-4 text-sm text-gray-600">{formatDate(user.created_at)}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{formatDate(user.last_login)}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => {
                                setSelectedUser(user);
                                setIsTransactionModalOpen(true);
                              }}
                              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                              title="Credit/Debit"
                            >
                              <DollarSign size={16} />
                            </button>
                            <button
                              onClick={() => openModal(user)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                              title="Edit"
                            >
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(user.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="flex justify-between items-center px-6 py-4 border-t border-gray-200 bg-gray-50">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span className="text-sm text-gray-600">Page {currentPage} of {totalPages}</span>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* User Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white">
              <h2 className="text-xl font-semibold">{editingUser ? 'Edit User' : 'Add New User'}</h2>
              <button onClick={closeModal} className="p-1 hover:bg-gray-100 rounded-lg transition"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              {formError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700 flex items-center gap-2">
                  <AlertCircle size={16} />{formError}
                </div>
              )}
              
              {!editingUser && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Username <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={(e) => setFormData({...formData, username: e.target.value.toLowerCase().replace(/\s/g, '')})}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="johndoe123"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Username must be unique and at least 3 characters</p>
                  </div>
                </>
              )}
              
              {editingUser && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      value={formData.username}
                      disabled
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl bg-gray-50 text-gray-500"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Username cannot be changed</p>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {editingUser ? 'New Password (optional)' : 'Password *'}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder={editingUser ? "Leave blank to keep current password" : "Min. 6 characters"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                {!editingUser && <p className="text-xs text-gray-500 mt-1">Password must be at least 6 characters</p>}
              </div>
              
              {(formData.password || !editingUser) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password {!editingUser && <span className="text-red-500">*</span>}</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="Confirm password"
                    />
                  </div>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl outline-none bg-white"
                >
                  <option value="user">User</option>
                  <option value="moderator">Moderator</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl outline-none bg-white"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
              
              {!editingUser && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Initial Balance</label>
                  <input
                    type="number"
                    name="initialBalance"
                    value={formData.initialBalance}
                    onChange={(e) => setFormData({...formData, initialBalance: parseFloat(e.target.value)})}
                    step="0.01"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              )}
            </div>
            <div className="flex gap-3 p-6 border-t border-gray-200 sticky bottom-0 bg-white">
              <button onClick={closeModal} className="flex-1 px-4 py-2 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition">Cancel</button>
              <button onClick={saveUser} disabled={isSubmitting} className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-medium hover:shadow-lg transition disabled:opacity-50">
                {isSubmitting ? 'Saving...' : (editingUser ? 'Update' : 'Create')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transaction Modal */}
      {isTransactionModalOpen && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold">{transactionType === 'credit' ? 'Add Credit' : 'Process Debit'}</h2>
              <button onClick={closeTransactionModal} className="p-1 hover:bg-gray-100 rounded-lg transition"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-600">User: <span className="font-semibold">{selectedUser.name}</span></p>
                {selectedUser.username && <p className="text-sm text-gray-600">Username: <span className="font-mono">@{selectedUser.username}</span></p>}
                <p className="text-sm text-gray-600">Current Balance: <span className={`font-semibold ${selectedUser.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${Math.abs(selectedUser.balance).toLocaleString()}
                </span></p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Transaction Type</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setTransactionType('credit')}
                    className={`flex-1 py-2 rounded-xl font-medium transition flex items-center justify-center gap-2 ${transactionType === 'credit' ? 'bg-green-600 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
                  >
                    <TrendingUp size={16} /> Credit (+)
                  </button>
                  <button
                    onClick={() => setTransactionType('debit')}
                    className={`flex-1 py-2 rounded-xl font-medium transition flex items-center justify-center gap-2 ${transactionType === 'debit' ? 'bg-red-600 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
                  >
                    <TrendingDown size={16} /> Debit (-)
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount ($)</label>
                <input
                  type="number"
                  value={transactionAmount}
                  onChange={(e) => setTransactionAmount(e.target.value)}
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Note (Optional)</label>
                <textarea
                  value={transactionNote}
                  onChange={(e) => setTransactionNote(e.target.value)}
                  rows="2"
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Add a note..."
                />
              </div>
              {formError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700 flex items-center gap-2">
                  <AlertCircle size={16} />{formError}
                </div>
              )}
            </div>
            <div className="flex gap-3 p-6 border-t border-gray-200">
              <button onClick={closeTransactionModal} className="flex-1 px-4 py-2 border border-gray-300 rounded-xl">Cancel</button>
              <button
                onClick={processTransaction}
                disabled={isSubmitting}
                className={`flex-1 px-4 py-2 rounded-xl text-white font-medium ${transactionType === 'credit' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
              >
                {isSubmitting ? 'Processing...' : `Process ${transactionType}`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl p-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={24} className="text-red-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Delete User</h3>
              <p className="text-gray-500 mb-6">Are you sure? This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteConfirmId(null)} className="flex-1 px-4 py-2 border border-gray-300 rounded-xl">Cancel</button>
                <button onClick={deleteUser} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-xl">Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;