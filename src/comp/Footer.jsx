import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-4">
      <div className="px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm">
            © 2024 PayFlex. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-2 md:mt-0">
            <a href="#" className="text-gray-600 hover:text-blue-600 text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 text-sm">Terms of Service</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 text-sm">Help Center</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 text-sm">Contact Us</a>
          </div>
        </div>
        <p className="text-center text-gray-500 text-xs mt-4">
          PayFlex is a registered trademark. Banking services provided by partner banks.
        </p>
      </div>
    </footer>
  );
};

export default Footer;