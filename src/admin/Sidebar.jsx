import React, { useState } from 'react';
import { Home, CreditCard, Smartphone, Wifi, Zap, Tv, User, Menu, X, TrendingUp, Settings, Users2, Mail, LogOutIcon,Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ isOpen, toggleSidebar }) => {

  const back_end_url= import.meta.env.VITE_BACK_END_URL

  const navigate = useNavigate();
  
  const services = [
    { id: 1, href: "/admin/user", name: "Users Management", icon: <Users2 />, color: "bg-blue-500", description: "Users Management" },
    { id: 2, href: "/admin/data", name: "Data Settings", icon: <Wifi />, color: "bg-green-500", description: "Data Settings" },
    { id: 3, href: "/admin/cable", name: "CableTV Settings", icon: <Tv />, color: "bg-green-500", description: "Cable Tv Settings" },
    { id: 4, href: "/admin/email", name: "Email Notification", icon: <Mail/>, color: "bg-red-500", description: "Email" },
    { id: 4, href: "/admin/message", name: "PopUP Notification", icon: <Bell/>, color: "bg-red-500", description: "PopUP Notification" },

  ];

  // Logout function
  const logout = async () => {
    // Optional: Add confirmation dialog
    if (window.confirm('Are you sure you want to log out?')) {
      try {
        // Call logout API endpoint with credentials include
        await fetch(back_end_url+'/auth/logout', {
          method: 'POST',
          credentials: 'include', // This sends cookies with the request
        });
      } catch (err) {
        console.error('Logout API error:', err);
      }
      
    
      // Redirect to login page
      navigate('/login');
    }
  };

  return (
    <aside className={`${isOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col h-full`}>
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {isOpen && (
            <h1 className="text-2xl font-bold text-blue-600">PayFlex</h1>
          )}
          <button 
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      
      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="mb-8">
          <p className={`text-xs font-semibold text-gray-500 uppercase mb-2 ${!isOpen && 'text-center'}`}>
            {isOpen ? "Main Menu" : "•"}
          </p>
          <ul className="space-y-2">
            <li>
              <a href="/admin/dash" className="flex items-center p-3 text-blue-600 bg-blue-50 rounded-lg">
                <Home size={20} />
                {isOpen && <span className="ml-3 font-medium">Dashboard</span>}
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center p-3 text-gray-700 hover:bg-gray-100 rounded-lg">
                <CreditCard size={20} />
                {isOpen && <span className="ml-3">Account</span>}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className={`text-xs font-semibold text-gray-500 uppercase mb-2 ${!isOpen && 'text-center'}`}>
            {isOpen ? "Services" : "•"}
          </p>
          <ul className="space-y-2">
            {services.map((service) => (
              <li key={service.id}>
                <a 
                  href={service.href} 
                  className="flex items-center p-3 text-gray-700 hover:bg-gray-100 rounded-lg group"
                >
                  <div className={`p-2 rounded-lg ${service.color} text-white`}>
                    {service.icon}
                  </div>
                  
                  {isOpen && (
                    <div className="ml-3">
                      <span className="font-medium">{service.name}</span>
                      <p className="text-xs text-gray-500">{service.description}</p>
                    </div>
                  )}
                </a>
              </li>
            ))}
            
            {/* Logout Button */}
            <li>
              <button
                onClick={logout}
                className="w-full flex items-center p-3 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg group transition-colors"
              >
                <div className="p-2 rounded-lg bg-red-500 text-white">
                  <LogOutIcon size={20} />
                </div>
                
                {isOpen && (
                  <div className="ml-3 text-left">
                    <span className="font-medium">Log Out</span>
                    <p className="text-xs text-gray-500">Sign out of account</p>
                  </div>
                )}
              </button>
            </li>
          </ul>
        </div>
      </nav>
      
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center p-3 hover:bg-gray-100 rounded-lg cursor-pointer">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <User size={18} className="text-blue-600" />
          </div>
          {isOpen && (
            <div className="ml-3">
              <p className="font-medium">John C.</p>
              <p className="text-xs text-gray-500">View Profile</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;