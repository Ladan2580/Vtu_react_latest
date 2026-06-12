import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import MainContent from './TransactionHistory';
import Footer from './Footer';

const DataPurchaseForm = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      
      <div className="flex-1 flex-col overflow-auto">
        <Header />
        <MainContent />
        <Footer />
      </div>
    </div>
  );
};

export default DataPurchaseForm;