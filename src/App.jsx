import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';

import Transaction from './comp/TransactionHistoryPage';
import Dashboard from './comp/Dashbord';
import BuyDataPage from './comp/BuyDataPage';
import AirtimePage from './comp/AirtimePage';
import CableUser from './comp/CableUserPage';
import BillUserPage from './comp/BillUserPage';
import Login from './comp/AuthPage';
import AuthForgot from './comp/AuthForgot';
import AuthReset from './comp/AuthReset';

import DataAdmin from './admin/AdminDataPage';
import AdminCable from './admin/AdminCablePage';
import UserAdmin from './admin/UserManagementPage';
import AdminDashboard from './admin/TransactionPage';
import Email from './admin/EmailPage';
import LandingPage from './comp/LandingPage'
import Notification from './admin/NotificationPage'

function App() {

   const back_end_url= import.meta.env.VITE_BACK_END_URL
   
  const [user, setUser] = useState(null); // { role: "user" | "admin" }
  const [loading, setLoading] = useState(true);

  // 🔍 Check login on app load
  useEffect(() => {
    axios.post(back_end_url+"/services/check_login", {}, {
      withCredentials: true
    })
    .then(res => {
      if (res.data.login === "success") {
        setUser({ role: res.data.role });
      } else {
        setUser(null);
      }
    })
    .catch(() => setUser(null))
    .finally(() => setLoading(false));
  }, []);

  // 🔒 Route protection function
  const protect = (element, role = null) => {
    if (loading) return <p>Loading...</p>;

    if (!user) return <Navigate to="/login" />;

    if (role && user.role !== role) return <Navigate to="/" />;

    return element;
  };

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LandingPage/>} />
      <Route path="/login" element={<Login />} />
      <Route path="/reset" element={<AuthReset />} />
      <Route path="/forgot" element={<AuthForgot />} />

      {/* User routes */}
      <Route path="/dashboard" element={protect(<Dashboard />)} />
      <Route path="/transaction" element={protect(<Transaction />)} />
      <Route path="/data" element={protect(<BuyDataPage />)} />
      <Route path="/airtime" element={protect(<AirtimePage />)} />
      <Route path="/cable" element={protect(<CableUser />)} />
      <Route path="/bill" element={protect(<BillUserPage />)} />

      {/* Admin routes */}
      <Route path="/admin/data" element={protect(<DataAdmin />, "admin")} />
      <Route path="/admin/cable" element={protect(<AdminCable />, "admin")} />
      <Route path="/admin/user" element={protect(<UserAdmin />, "admin")} />
      <Route path="/admin/dash" element={protect(<AdminDashboard />, "admin")} />
      <Route path="/admin/email" element={protect(<Email />, "admin")} />
       <Route path="/admin/message" element={protect(<Notification />, "admin")} />
    </Routes>
  );
}

export default App;