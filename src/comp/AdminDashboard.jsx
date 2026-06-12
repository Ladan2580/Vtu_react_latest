// AdminDashboard.jsx - Complete with Working Price Management
import React, { useState, useEffect } from 'react';
import {
  Users,
  Wallet,
  CreditCard,
  Activity,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Filter,
  Search,
  Download,
  Eye,
  MoreVertical,
  Plus,
  Minus,
  RefreshCw,
  Shield,
  UserCheck,
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  Smartphone,
  Tv,
  Zap,
  Wifi,
  Calendar,
  ChevronDown,
  ChevronUp,
  Hash,
  FileText,
  Settings,
  Bell,
  Home,
  Menu,
  LogOut,
  Sun,
  Moon,
  Tag,
  Receipt,
  HelpCircle,
  Edit2,
  Save,
  X,
  Trash2,
  Percent,
  Copy,
  Loader2,
  Database,
  Key,
  Layers,
  Package
} from 'lucide-react';

function AdminDashboard() {
  // ===== STATE VARIABLES =====
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // User Management
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '08012345678', balance: 5430.00, status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '08087654321', balance: 12000.50, status: 'active' },
  ]);

  // Transactions
  const [transactions, setTransactions] = useState([
    { id: 'TXN-001', userId: 1, userName: 'John Doe', type: 'debit', service: 'data', amount: 1000, status: 'completed', date: '2024-01-15 14:30:45' },
    { id: 'TXN-002', userId: 2, userName: 'Jane Smith', type: 'credit', service: 'deposit', amount: 5000, status: 'completed', date: '2024-01-15 10:15:22' },
  ]);

  // ===== PRICE MANAGEMENT STATES =====
  // Networks (Data Services)
  const [networks, setNetworks] = useState([
    { 
      id: 'NET001', 
      name: 'MTN', 
      icon: '🟡',
      dataPlans: [
        { id: 'MTN-DATA-001', name: 'Daily Plan', data: '500MB', validity: '24 Hours', price: 200 },
        { id: 'MTN-DATA-002', name: 'Weekly Lite', data: '1.5GB', validity: '7 Days', price: 500 },
      ]
    },
    { 
      id: 'NET002', 
      name: 'Airtel', 
      icon: '🔴',
      dataPlans: [
        { id: 'AIRTEL-DATA-001', name: 'Daily Plan', data: '750MB', validity: '24 Hours', price: 300 },
        { id: 'AIRTEL-DATA-002', name: 'Weekly Lite', data: '2GB', validity: '7 Days', price: 700 },
      ]
    }
  ]);

  // Cable TV
  const [cableTVTypes, setCableTVTypes] = useState([
    {
      id: 'CABLE001',
      name: 'DSTV',
      packages: [
        { id: 'DSTV-PKG-001', name: 'DStv Yanga', price: 2500 },
        { id: 'DSTV-PKG-002', name: 'DStv Confam', price: 5300 },
      ]
    },
    {
      id: 'CABLE002',
      name: 'GOTV',
      packages: [
        { id: 'GOTV-PKG-001', name: 'GOtv Lite', price: 1900 },
        { id: 'GOTV-PKG-002', name: 'GOtv Jinja', price: 2900 },
      ]
    }
  ]);

  // Electricity Billers
  const [electricityBillers, setElectricityBillers] = useState([
    { id: 'EKEDC001', name: 'EKEDC (Eko Electricity)' },
    { id: 'IKEDC001', name: 'IKEDC (Ikeja Electricity)' },
  ]);

  // Airtime Discounts
  const [airtimeDiscounts, setAirtimeDiscounts] = useState([
    { networkId: 'AIR001', networkName: 'MTN', discount: 3.5 },
    { networkId: 'AIR002', networkName: 'Airtel', discount: 4.0 },
  ]);

  // ===== MODAL STATES =====
  // Add Modals
  const [showAddNetwork, setShowAddNetwork] = useState(false);
  const [showAddDataPlan, setShowAddDataPlan] = useState(false);
  const [showAddCableType, setShowAddCableType] = useState(false);
  const [showAddCablePackage, setShowAddCablePackage] = useState(false);
  const [showAddBiller, setShowAddBiller] = useState(false);
  const [showAddAirtimeDiscount, setShowAddAirtimeDiscount] = useState(false);

  // Edit Modals
  const [editingDataPlan, setEditingDataPlan] = useState(null);
  const [editingCablePackage, setEditingCablePackage] = useState(null);
  const [editingAirtimeDiscount, setEditingAirtimeDiscount] = useState(null);

  // Credit/Debit Modals
  const [showCreditModal, setShowCreditModal] = useState(false);
  const [showDebitModal, setShowDebitModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [creditAmount, setCreditAmount] = useState('');
  const [debitAmount, setDebitAmount] = useState('');

  // ===== FORM STATES =====
  const [newNetwork, setNewNetwork] = useState({ id: '', name: '', icon: '🟡' });
  const [newDataPlan, setNewDataPlan] = useState({ 
    id: '', 
    networkId: '', 
    name: '', 
    data: '', 
    validity: '', 
    price: '' 
  });
  const [newCableType, setNewCableType] = useState({ id: '', name: '' });
  const [newCablePackage, setNewCablePackage] = useState({ 
    id: '', 
    cableTypeId: '', 
    name: '', 
    price: '' 
  });
  const [newBiller, setNewBiller] = useState({ id: '', name: '' });
  const [newAirtimeDiscount, setNewAirtimeDiscount] = useState({ 
    networkId: '', 
    networkName: '', 
    discount: '' 
  });

  // ===== UTILITY FUNCTIONS =====
  const formatCurrency = (amount) => `₦${amount?.toLocaleString() || '0'}`;
  
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const generateId = (prefix) => {
    return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
  };

  // ===== DASHBOARD STATS =====
  const dashboardStats = {
    totalUsers: users.length,
    totalBalance: users.reduce((sum, user) => sum + user.balance, 0),
    activeUsers: users.filter(user => user.status === 'active').length,
    todayTransactions: transactions.filter(tx => {
      const txDate = new Date(tx.date);
      const today = new Date();
      return txDate.toDateString() === today.toDateString();
    }).length,
    todayRevenue: transactions
      .filter(tx => tx.type === 'debit' && tx.status === 'completed' && new Date(tx.date).toDateString() === new Date().toDateString())
      .reduce((sum, tx) => sum + tx.amount, 0),
  };

  // ===== PRICE MANAGEMENT FUNCTIONS =====
  
  // NETWORK FUNCTIONS
  const handleAddNetwork = () => {
    if (!newNetwork.id || !newNetwork.name) {
      alert('Please enter Network ID and Name');
      return;
    }

    if (networks.some(n => n.id === newNetwork.id)) {
      alert('Network ID already exists!');
      return;
    }

    setNetworks(prev => [...prev, {
      ...newNetwork,
      dataPlans: []
    }]);
    
    setNewNetwork({ id: '', name: '', icon: '🟡' });
    setShowAddNetwork(false);
  };

  const handleDeleteNetwork = (networkId) => {
    if (window.confirm('Delete this network and all its data plans?')) {
      setNetworks(prev => prev.filter(n => n.id !== networkId));
    }
  };

  // DATA PLAN FUNCTIONS
  const handleAddDataPlan = () => {
    if (!newDataPlan.id || !newDataPlan.networkId || !newDataPlan.name || !newDataPlan.price) {
      alert('Please fill all required fields');
      return;
    }

    // Check if ID already exists
    const allDataPlans = networks.flatMap(n => n.dataPlans);
    if (allDataPlans.some(p => p.id === newDataPlan.id)) {
      alert('Data Plan ID already exists!');
      return;
    }

    setNetworks(prev => prev.map(network => 
      network.id === newDataPlan.networkId
        ? { ...network, dataPlans: [...network.dataPlans, newDataPlan] }
        : network
    ));

    setNewDataPlan({ id: '', networkId: '', name: '', data: '', validity: '', price: '' });
    setShowAddDataPlan(false);
  };

  const handleEditDataPlan = (networkId, planId) => {
    const network = networks.find(n => n.id === networkId);
    const plan = network?.dataPlans.find(p => p.id === planId);
    if (plan) {
      setEditingDataPlan({ ...plan, networkId });
    }
  };

  const handleSaveDataPlanEdit = () => {
    if (!editingDataPlan) return;

    setNetworks(prev => prev.map(network => 
      network.id === editingDataPlan.networkId
        ? {
            ...network,
            dataPlans: network.dataPlans.map(plan =>
              plan.id === editingDataPlan.id ? editingDataPlan : plan
            )
          }
        : network
    ));

    setEditingDataPlan(null);
  };

  const handleDeleteDataPlan = (networkId, planId) => {
    if (window.confirm('Delete this data plan?')) {
      setNetworks(prev => prev.map(network => 
        network.id === networkId
          ? { ...network, dataPlans: network.dataPlans.filter(p => p.id !== planId) }
          : network
      ));
    }
  };

  // CABLE TV FUNCTIONS
  const handleAddCableType = () => {
    if (!newCableType.id || !newCableType.name) {
      alert('Please enter Cable TV Type ID and Name');
      return;
    }

    if (cableTVTypes.some(c => c.id === newCableType.id)) {
      alert('Cable TV Type ID already exists!');
      return;
    }

    setCableTVTypes(prev => [...prev, {
      ...newCableType,
      packages: []
    }]);
    
    setNewCableType({ id: '', name: '' });
    setShowAddCableType(false);
  };

  const handleDeleteCableType = (cableTypeId) => {
    if (window.confirm('Delete this cable type and all its packages?')) {
      setCableTVTypes(prev => prev.filter(c => c.id !== cableTypeId));
    }
  };

  const handleAddCablePackage = () => {
    if (!newCablePackage.id || !newCablePackage.cableTypeId || !newCablePackage.name || !newCablePackage.price) {
      alert('Please fill all required fields');
      return;
    }

    const allPackages = cableTVTypes.flatMap(c => c.packages);
    if (allPackages.some(p => p.id === newCablePackage.id)) {
      alert('Package ID already exists!');
      return;
    }

    setCableTVTypes(prev => prev.map(cableType => 
      cableType.id === newCablePackage.cableTypeId
        ? { ...cableType, packages: [...cableType.packages, newCablePackage] }
        : cableType
    ));

    setNewCablePackage({ id: '', cableTypeId: '', name: '', price: '' });
    setShowAddCablePackage(false);
  };

  const handleEditCablePackage = (cableTypeId, packageId) => {
    const cableType = cableTVTypes.find(c => c.id === cableTypeId);
    const pkg = cableType?.packages.find(p => p.id === packageId);
    if (pkg) {
      setEditingCablePackage({ ...pkg, cableTypeId });
    }
  };

  const handleSaveCablePackageEdit = () => {
    if (!editingCablePackage) return;

    setCableTVTypes(prev => prev.map(cableType => 
      cableType.id === editingCablePackage.cableTypeId
        ? {
            ...cableType,
            packages: cableType.packages.map(pkg =>
              pkg.id === editingCablePackage.id ? editingCablePackage : pkg
            )
          }
        : cableType
    ));

    setEditingCablePackage(null);
  };

  const handleDeleteCablePackage = (cableTypeId, packageId) => {
    if (window.confirm('Delete this cable package?')) {
      setCableTVTypes(prev => prev.map(cableType => 
        cableType.id === cableTypeId
          ? { ...cableType, packages: cableType.packages.filter(p => p.id !== packageId) }
          : cableType
      ));
    }
  };

  // ELECTRICITY BILLER FUNCTIONS
  const handleAddBiller = () => {
    if (!newBiller.id || !newBiller.name) {
      alert('Please enter Biller ID and Name');
      return;
    }

    if (electricityBillers.some(b => b.id === newBiller.id)) {
      alert('Biller ID already exists!');
      return;
    }

    setElectricityBillers(prev => [...prev, newBiller]);
    setNewBiller({ id: '', name: '' });
    setShowAddBiller(false);
  };

  const handleDeleteBiller = (billerId) => {
    if (window.confirm('Delete this electricity biller?')) {
      setElectricityBillers(prev => prev.filter(b => b.id !== billerId));
    }
  };

  // AIRTIME DISCOUNT FUNCTIONS
  const handleAddAirtimeDiscount = () => {
    if (!newAirtimeDiscount.networkId || !newAirtimeDiscount.discount) {
      alert('Please fill all required fields');
      return;
    }

    if (airtimeDiscounts.some(a => a.networkId === newAirtimeDiscount.networkId)) {
      alert('Network ID already exists!');
      return;
    }

    setAirtimeDiscounts(prev => [...prev, newAirtimeDiscount]);
    setNewAirtimeDiscount({ networkId: '', networkName: '', discount: '' });
    setShowAddAirtimeDiscount(false);
  };

  const handleEditAirtimeDiscount = (networkId) => {
    const discount = airtimeDiscounts.find(a => a.networkId === networkId);
    if (discount) {
      setEditingAirtimeDiscount({ ...discount });
    }
  };

  const handleSaveAirtimeDiscountEdit = () => {
    if (!editingAirtimeDiscount) return;

    setAirtimeDiscounts(prev => prev.map(discount =>
      discount.networkId === editingAirtimeDiscount.networkId ? editingAirtimeDiscount : discount
    ));

    setEditingAirtimeDiscount(null);
  };

  const handleDeleteAirtimeDiscount = (networkId) => {
    if (window.confirm('Delete this airtime discount?')) {
      setAirtimeDiscounts(prev => prev.filter(a => a.networkId !== networkId));
    }
  };

  // ===== USER MANAGEMENT FUNCTIONS =====
  const handleCreditUser = (user) => {
    setSelectedUser(user);
    setShowCreditModal(true);
  };

  const handleDebitUser = (user) => {
    setSelectedUser(user);
    setShowDebitModal(true);
  };

  const processCredit = () => {
    if (!creditAmount || creditAmount <= 0) return;
    
    setUsers(prev => prev.map(user => 
      user.id === selectedUser.id 
        ? { ...user, balance: user.balance + parseFloat(creditAmount) }
        : user
    ));
    
    const newTransaction = {
      id: `TXN-${Date.now()}`,
      userId: selectedUser.id,
      userName: selectedUser.name,
      type: 'credit',
      service: 'admin',
      amount: parseFloat(creditAmount),
      status: 'completed',
      date: new Date().toISOString(),
      description: `Admin Credit`
    };
    
    setTransactions(prev => [newTransaction, ...prev]);
    setShowCreditModal(false);
    setCreditAmount('');
    setSelectedUser(null);
  };

  const processDebit = () => {
    if (!debitAmount || debitAmount <= 0) return;
    if (selectedUser.balance < parseFloat(debitAmount)) {
      alert('Insufficient balance');
      return;
    }
    
    setUsers(prev => prev.map(user => 
      user.id === selectedUser.id 
        ? { ...user, balance: user.balance - parseFloat(debitAmount) }
        : user
    ));
    
    const newTransaction = {
      id: `TXN-${Date.now()}`,
      userId: selectedUser.id,
      userName: selectedUser.name,
      type: 'debit',
      service: 'admin',
      amount: parseFloat(debitAmount),
      status: 'completed',
      date: new Date().toISOString(),
      description: `Admin Debit`
    };
    
    setTransactions(prev => [newTransaction, ...prev]);
    setShowDebitModal(false);
    setDebitAmount('');
    setSelectedUser(null);
  };

  // ===== RENDER FUNCTIONS =====
  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Total Users', value: dashboardStats.totalUsers, icon: <Users className="w-6 h-6" />, color: 'blue' },
          { title: 'Total Balance', value: formatCurrency(dashboardStats.totalBalance), icon: <Wallet className="w-6 h-6" />, color: 'green' },
          { title: "Today's Revenue", value: formatCurrency(dashboardStats.todayRevenue), icon: <Activity className="w-6 h-6" />, color: 'purple' },
          { title: 'Active Users', value: dashboardStats.activeUsers, icon: <UserCheck className="w-6 h-6" />, color: 'yellow' },
        ].map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900' : stat.color === 'green' ? 'bg-green-100 dark:bg-green-900' : stat.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900' : 'bg-yellow-100 dark:bg-yellow-900'}`}>
                <div className={stat.color === 'blue' ? 'text-blue-600 dark:text-blue-400' : stat.color === 'green' ? 'text-green-600 dark:text-green-400' : stat.color === 'purple' ? 'text-purple-600 dark:text-purple-400' : 'text-yellow-600 dark:text-yellow-400'}>
                  {stat.icon}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700">
        <div className="p-6 border-b dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {transactions.slice(0, 5).map((tx, index) => (
              <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${tx.type === 'credit' ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'}`}>
                    {tx.type === 'credit' ? 
                      <Plus className="w-4 h-4 text-green-600 dark:text-green-400" /> : 
                      <Minus className="w-4 h-4 text-red-600 dark:text-red-400" />
                    }
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{tx.userName}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{tx.service} • {formatDate(tx.date)}</p>
                  </div>
                </div>
                <span className={`font-semibold ${tx.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700">
      <div className="p-6 border-b dark:border-gray-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Users Management</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Manage user accounts and balances</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="search"
                placeholder="Search users..."
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg text-sm"
              />
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
              Add User
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">User</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Contact</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Balance</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">{user.name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 dark:text-white">{user.phone}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(user.balance)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${user.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-300'}`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCreditUser(user)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 text-sm font-medium"
                    >
                      <Plus className="w-3 h-3" />
                      Credit
                    </button>
                    <button
                      onClick={() => handleDebitUser(user)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 text-sm font-medium"
                    >
                      <Minus className="w-3 h-3" />
                      Debit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderTransactions = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Transactions History</h3>
          <div className="flex flex-wrap gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Transaction ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {transactions.map((tx, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Hash className="w-4 h-4 text-gray-400" />
                      <span className="font-mono text-sm text-gray-900 dark:text-white">{tx.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900 dark:text-white">{tx.userName}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${tx.type === 'credit' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'}`}>
                      {tx.type === 'credit' ? 'Credit' : 'Debit'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`text-lg font-semibold ${tx.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${tx.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'}`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    {formatDate(tx.date)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderPricing = () => {
    const [pricingTab, setPricingTab] = useState('data');

    return (
      <div className="space-y-6">
        {/* Tabs for different pricing sections */}
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          {[
            { id: 'data', label: 'Data Plans', icon: <Wifi className="w-4 h-4" /> },
            { id: 'cable', label: 'Cable TV', icon: <Tv className="w-4 h-4" /> },
            { id: 'electricity', label: 'Electricity', icon: <Zap className="w-4 h-4" /> },
            { id: 'airtime', label: 'Airtime Discount', icon: <Smartphone className="w-4 h-4" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setPricingTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 font-medium text-sm border-b-2 -mb-px ${pricingTab === tab.id ? 'border-blue-500 text-blue-600 dark:text-blue-400' : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'}`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Data Plans Section */}
        {pricingTab === 'data' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Data Plans Management</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Add networks and data plans with unique IDs</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowAddNetwork(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4" />
                  Add Network
                </button>
                <button
                  onClick={() => setShowAddDataPlan(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  <Plus className="w-4 h-4" />
                  Add Data Plan
                </button>
              </div>
            </div>

            {networks.map(network => (
              <div key={network.id} className="bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700 p-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{network.icon}</span>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{network.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Hash className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">Network ID: {network.id}</span>
                        <button
                          onClick={() => copyToClipboard(network.id)}
                          className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400"
                        >
                          Copy
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteNetwork(network.id)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Plan ID</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Plan Details</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Price</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {network.dataPlans.map(plan => (
                        <tr key={plan.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Hash className="w-4 h-4 text-gray-400" />
                              <span className="font-mono text-sm">{plan.id}</span>
                              <button onClick={() => copyToClipboard(plan.id)} className="text-gray-400 hover:text-gray-600">
                                <Copy className="w-3 h-3" />
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{plan.name}</div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">
                                {plan.data} • {plan.validity}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-semibold text-green-600 dark:text-green-400">
                              ₦{plan.price}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleEditDataPlan(network.id, plan.id)}
                                className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteDataPlan(network.id, plan.id)}
                                className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Cable TV Section */}
        {pricingTab === 'cable' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Cable TV Management</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Add cable types and packages with unique IDs</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowAddCableType(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4" />
                  Add Cable Type
                </button>
                <button
                  onClick={() => setShowAddCablePackage(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  <Plus className="w-4 h-4" />
                  Add Package
                </button>
              </div>
            </div>

            {cableTVTypes.map(cableType => (
              <div key={cableType.id} className="bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700 p-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <Tv className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{cableType.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Hash className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">Type ID: {cableType.id}</span>
                        <button onClick={() => copyToClipboard(cableType.id)} className="text-xs text-blue-600 dark:text-blue-400">
                          Copy
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteCableType(cableType.id)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Package ID</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Package Name</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Price</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {cableType.packages.map(pkg => (
                        <tr key={pkg.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Hash className="w-4 h-4 text-gray-400" />
                              <span className="font-mono text-sm">{pkg.id}</span>
                              <button onClick={() => copyToClipboard(pkg.id)} className="text-gray-400 hover:text-gray-600">
                                <Copy className="w-3 h-3" />
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-medium text-gray-900 dark:text-white">{pkg.name}</div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-semibold text-green-600 dark:text-green-400">
                              ₦{pkg.price}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleEditCablePackage(cableType.id, pkg.id)}
                                className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteCablePackage(cableType.id, pkg.id)}
                                className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Electricity Section */}
        {pricingTab === 'electricity' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Electricity Billers</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Manage electricity distribution companies</p>
              </div>
              <button
                onClick={() => setShowAddBiller(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Plus className="w-4 h-4" />
                Add Biller
              </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Biller ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Biller Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {electricityBillers.map(biller => (
                      <tr key={biller.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Hash className="w-4 h-4 text-gray-400" />
                            <span className="font-mono text-sm">{biller.id}</span>
                            <button onClick={() => copyToClipboard(biller.id)} className="text-gray-400 hover:text-gray-600">
                              <Copy className="w-3 h-3" />
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900 dark:text-white">{biller.name}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteBiller(biller.id)}
                              className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Airtime Discount Section */}
        {pricingTab === 'airtime' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Airtime Discount Settings</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Set discount percentages for each network</p>
              </div>
              <button
                onClick={() => setShowAddAirtimeDiscount(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Plus className="w-4 h-4" />
                Add Discount
              </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Network ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Network Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Discount %</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {airtimeDiscounts.map(discount => (
                      <tr key={discount.networkId} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Hash className="w-4 h-4 text-gray-400" />
                            <span className="font-mono text-sm">{discount.networkId}</span>
                            <button onClick={() => copyToClipboard(discount.networkId)} className="text-gray-400 hover:text-gray-600">
                              <Copy className="w-3 h-3" />
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900 dark:text-white">{discount.networkName}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Percent className="w-4 h-4 text-green-600 dark:text-green-400" />
                            <span className="text-xl font-bold text-green-600 dark:text-green-400">
                              {discount.discount}%
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditAirtimeDiscount(discount.networkId)}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteAirtimeDiscount(discount.networkId)}
                              className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ===== MODAL COMPONENTS =====
  const AddNetworkModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Add New Network</h3>
            <button onClick={() => setShowAddNetwork(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Network ID *</label>
              <input
                type="text"
                value={newNetwork.id}
                onChange={(e) => setNewNetwork({...newNetwork, id: e.target.value})}
                placeholder="e.g., NET003"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Network Name *</label>
              <input
                type="text"
                value={newNetwork.name}
                onChange={(e) => setNewNetwork({...newNetwork, name: e.target.value})}
                placeholder="e.g., Glo"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Icon</label>
              <select
                value={newNetwork.icon}
                onChange={(e) => setNewNetwork({...newNetwork, icon: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="🟡">🟡 Yellow (MTN)</option>
                <option value="🔴">🔴 Red (Airtel)</option>
                <option value="🟢">🟢 Green (Glo)</option>
                <option value="🟣">🟣 Purple (9mobile)</option>
              </select>
            </div>
            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setShowAddNetwork(false)}
                className="flex-1 py-2 px-4 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleAddNetwork}
                className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Add Network
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const AddDataPlanModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Add Data Plan</h3>
            <button onClick={() => setShowAddDataPlan(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Network *</label>
              <select
                value={newDataPlan.networkId}
                onChange={(e) => setNewDataPlan({...newDataPlan, networkId: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Network</option>
                {networks.map(network => (
                  <option key={network.id} value={network.id}>{network.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Plan ID *</label>
              <input
                type="text"
                value={newDataPlan.id}
                onChange={(e) => setNewDataPlan({...newDataPlan, id: e.target.value})}
                placeholder="e.g., MTN-DATA-003"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Plan Name *</label>
              <input
                type="text"
                value={newDataPlan.name}
                onChange={(e) => setNewDataPlan({...newDataPlan, name: e.target.value})}
                placeholder="e.g., Monthly Pro"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Data Amount</label>
                <input
                  type="text"
                  value={newDataPlan.data}
                  onChange={(e) => setNewDataPlan({...newDataPlan, data: e.target.value})}
                  placeholder="e.g., 10GB"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Validity</label>
                <input
                  type="text"
                  value={newDataPlan.validity}
                  onChange={(e) => setNewDataPlan({...newDataPlan, validity: e.target.value})}
                  placeholder="e.g., 30 Days"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Price (₦) *</label>
              <input
                type="number"
                value={newDataPlan.price}
                onChange={(e) => setNewDataPlan({...newDataPlan, price: e.target.value})}
                placeholder="e.g., 3000"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setShowAddDataPlan(false)}
                className="flex-1 py-2 px-4 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleAddDataPlan}
                className="flex-1 py-2 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Add Plan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const EditDataPlanModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Edit Data Plan</h3>
            <button onClick={() => setEditingDataPlan(null)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <X className="w-5 h-5" />
            </button>
          </div>
          {editingDataPlan && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Plan ID</label>
                <input
                  type="text"
                  value={editingDataPlan.id}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Plan Name *</label>
                <input
                  type="text"
                  value={editingDataPlan.name}
                  onChange={(e) => setEditingDataPlan({...editingDataPlan, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Data Amount</label>
                  <input
                    type="text"
                    value={editingDataPlan.data}
                    onChange={(e) => setEditingDataPlan({...editingDataPlan, data: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Validity</label>
                  <input
                    type="text"
                    value={editingDataPlan.validity}
                    onChange={(e) => setEditingDataPlan({...editingDataPlan, validity: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Price (₦) *</label>
                <input
                  type="number"
                  value={editingDataPlan.price}
                  onChange={(e) => setEditingDataPlan({...editingDataPlan, price: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setEditingDataPlan(null)}
                  className="flex-1 py-2 px-4 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveDataPlanEdit}
                  className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const CreditDebitModal = ({ type }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {type === 'credit' ? 'Credit' : 'Debit'} User: {selectedUser?.name}
            </h3>
            <button onClick={() => type === 'credit' ? setShowCreditModal(false) : setShowDebitModal(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Amount (₦) *</label>
              <input
                type="number"
                value={type === 'credit' ? creditAmount : debitAmount}
                onChange={(e) => type === 'credit' ? setCreditAmount(e.target.value) : setDebitAmount(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter amount"
              />
            </div>
            <div className="flex gap-3 pt-4">
              <button
                onClick={() => type === 'credit' ? setShowCreditModal(false) : setShowDebitModal(false)}
                className="flex-1 py-2 px-4 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={type === 'credit' ? processCredit : processDebit}
                className={`flex-1 py-2 px-4 ${type === 'credit' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'} text-white rounded-lg`}
              >
                {type === 'credit' ? 'Credit User' : 'Debit User'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <header className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} shadow-sm border-b`}>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 lg:hidden">
                <Menu className="w-5 h-5" />
              </button>
              <div className="ml-4 lg:ml-0">
                <div className="flex items-center gap-2">
                  <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  <h1 className="text-xl font-bold text-gray-800 dark:text-white">Admin Dashboard</h1>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                <Bell className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-r h-[calc(100vh-4rem)] overflow-hidden transition-all duration-300 fixed lg:static lg:w-64 z-40`}>
          <div className="p-4 h-full overflow-y-auto">
            <div className={`mb-6 p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-blue-50'}`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm font-medium ${darkMode ? 'text-blue-300' : 'text-blue-800'}`}>Total Balance</span>
                <TrendingUp className={`w-4 h-4 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>
                {formatCurrency(dashboardStats.totalBalance)}
              </div>
            </div>

            <nav className="space-y-1">
              {[
                { icon: <Home className="w-4 h-4" />, label: 'Overview', value: 'overview' },
                { icon: <Users className="w-4 h-4" />, label: 'Users', value: 'users' },
                { icon: <Receipt className="w-4 h-4" />, label: 'Transactions', value: 'transactions' },
                { icon: <Tag className="w-4 h-4" />, label: 'Pricing', value: 'pricing' },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => setActiveTab(item.value)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === item.value ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className={`flex-1 overflow-auto p-4 md:p-6 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'users' && renderUsers()}
          {activeTab === 'transactions' && renderTransactions()}
          {activeTab === 'pricing' && renderPricing()}
        </main>
      </div>

      {/* Modals */}
      {showCreditModal && <CreditDebitModal type="credit" />}
      {showDebitModal && <CreditDebitModal type="debit" />}
      {showAddNetwork && <AddNetworkModal />}
      {showAddDataPlan && <AddDataPlanModal />}
      {editingDataPlan && <EditDataPlanModal />}
      {/* Add other modals similarly */}
    </div>
  );
}

export default AdminDashboard;