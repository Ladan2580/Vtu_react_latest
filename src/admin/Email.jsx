import React, { useState } from 'react';
import {
  Send,
  Users,
  User,
  Mail,
  MessageSquare,
  Trash2,
  CheckCircle,
  AlertCircle,
  Info,
  X,
  AtSign,
  Sparkles,
  Loader2
} from 'lucide-react';

const EmailComposer = () => {

  const back_end_url= import.meta.env.VITE_BACK_END_URL
  // Form data state
  const [formData, setFormData] = useState({
    recipientType: 'single', // 'single' or 'all'
    singleEmail: '',
    subject: '',
    message: ''
  });

  const [isSending, setIsSending] = useState(false);
  const [notification, setNotification] = useState({ show: false, type: '', message: '' });
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Mock user list for autocomplete/dropdown
  const [availableUsers] = useState([
    { id: 1, email: 'john.doe@example.com', name: 'John Doe', avatar: 'JD', role: 'Admin' },
    { id: 2, email: 'jane.smith@example.com', name: 'Jane Smith', avatar: 'JS', role: 'Manager' },
    { id: 3, email: 'bob.johnson@example.com', name: 'Bob Johnson', avatar: 'BJ', role: 'User' },
    { id: 4, email: 'alice.williams@example.com', name: 'Alice Williams', avatar: 'AW', role: 'User' },
    { id: 5, email: 'charlie.brown@example.com', name: 'Charlie Brown', avatar: 'CB', role: 'User' },
    { id: 6, email: 'emma.davis@example.com', name: 'Emma Davis', avatar: 'ED', role: 'Manager' },
  ]);

  const filteredUsers = availableUsers.filter(user =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle form field changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Update search term for email autocomplete
    if (name === 'singleEmail') {
      setSearchTerm(value);
      setShowUserDropdown(value.length > 0);
    }
  };

  // Handle recipient type change
  const handleRecipientTypeChange = (type) => {
    setFormData(prev => ({
      ...prev,
      recipientType: type,
      singleEmail: type === 'all' ? '' : prev.singleEmail // Clear email when switching to all users
    }));
    setShowUserDropdown(false);
    setSearchTerm(type === 'all' ? '' : searchTerm);
  };

  // Reset entire form
  const handleReset = () => {
    setFormData({
      recipientType: 'single',
      singleEmail: '',
      subject: '',
      message: ''
    });
    setSearchTerm('');
    setShowUserDropdown(false);
    showNotification('info', 'Form has been reset');
  };

  const showNotification = (type, message) => {
    setNotification({ show: true, type, message });
    setTimeout(() => {
      setNotification({ show: false, type: '', message: '' });
    }, 5000);
  };

  const validateForm = () => {
    if (formData.recipientType === 'single' && !formData.singleEmail) {
      showNotification('error', 'Please enter or select a recipient email');
      return false;
    }
    if (formData.recipientType === 'single' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.singleEmail)) {
      showNotification('error', 'Please enter a valid email address');
      return false;
    }
    if (!formData.subject.trim()) {
      showNotification('error', 'Please enter a subject');
      return false;
    }
    if (!formData.message.trim()) {
      showNotification('error', 'Please enter a message');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSending(true);
    
    // Prepare payload from formData
    const payload = {
      recipientType: formData.recipientType,
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };
    
    if (formData.recipientType === 'single') {
      payload.recipientEmail = formData.singleEmail;
    }
    
    try {
      
      const response = await fetch(back_end_url+'/services/send_email', {
        method: 'POST',
        credentials:'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
       
      
      if (!response.ok) {
        throw new Error('Failed to send email');
      }
      
      const result = await response.json();
      if(result){
        showNotification('success', `Email sent successfully to ${formData.singleEmail}`);

      }
      console.log(formData)
      console.log(result)
      
      // Show success message
      if (formData.recipientType === 'single') {
        showNotification('success', `Email sent successfully to ${formData.singleEmail}`);
      } else {
        showNotification('success', `Email sent successfully to all users`);
      }
      
      // Reset form after successful send
      //handleReset();
      
    } catch (error) {
      console.error('Error sending email:', error);
      showNotification('error', 'Failed to send email. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const selectUser = (email) => {
    setFormData(prev => ({
      ...prev,
      singleEmail: email
    }));
    setSearchTerm(email);
    setShowUserDropdown(false);
  };

  const getNotificationStyles = () => {
    switch (notification.type) {
      case 'success':
        return 'bg-green-50 border-green-500 text-green-800';
      case 'error':
        return 'bg-red-50 border-red-500 text-red-800';
      case 'info':
        return 'bg-blue-50 border-blue-500 text-blue-800';
      default:
        return 'bg-gray-50 border-gray-500 text-gray-800';
    }
  };

  const getNotificationIcon = () => {
    switch (notification.type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-500" />;
      default:
        return null;
    }
  };

  // Get character count for message
  const messageCharCount = formData.message.length;
  const isMessageLong = messageCharCount > 500;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      {/* Notification Toast */}
      {notification.show && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-2 fade-in duration-300">
          <div className={`flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg ${getNotificationStyles()}`}>
            {getNotificationIcon()}
            <span className="text-sm font-medium">{notification.message}</span>
            <button
              onClick={() => setNotification({ show: false, type: '', message: '' })}
              className="ml-auto hover:opacity-70 transition-opacity"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 to-indigo-600 px-6 py-8 sm:px-8">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white">Email Notification Composer</h1>
                <p className="text-blue-100 mt-1">Send important updates to your users</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            {/* Recipient Type Selection */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <AtSign className="w-4 h-4" />
                Recipient Type
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => handleRecipientTypeChange('single')}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                    formData.recipientType === 'single'
                      ? 'bg-orange-600 text-white shadow-md ring-2 ring-orange-600 ring-offset-2'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <User className="w-4 h-4" />
                  Single User
                </button>
                <button
                  type="button"
                  onClick={() => handleRecipientTypeChange('all')}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                    formData.recipientType === 'all'
                      ? 'bg-orange-600 text-white shadow-md ring-2 ring-orange-600 ring-offset-2'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  All Users
                </button>
              </div>
            </div>

            {/* Single User Email Input with Autocomplete */}
            {formData.recipientType === 'single' && (
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Mail className="w-4 h-4" />
                  Recipient Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="singleEmail"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    placeholder="Enter email address or start typing to search..."
                    value={formData.singleEmail}
                    onChange={handleInputChange}
                    onFocus={() => setShowUserDropdown(true)}
                  />
                  {showUserDropdown && filteredUsers.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto">
                      {filteredUsers.map(user => (
                        <div
                          key={user.id}
                          onClick={() => selectUser(user.email)}
                          className="flex items-center gap-3 px-4 py-2 hover:bg-blue-50 cursor-pointer transition-colors border-b border-gray-100 last:border-0"
                        >
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-medium">
                            {user.avatar}
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                            <div className="text-xs text-gray-500">{user.email}</div>
                          </div>
                          <div className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                            {user.role}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {formData.singleEmail && formData.recipientType === 'single' && (
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    Will be sent to: {formData.singleEmail}
                  </div>
                )}
              </div>
            )}

            {/* All Users Warning */}
            {formData.recipientType === 'all' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-yellow-800">
                    <p className="font-medium">Sending to all users</p>
                    <p className="text-yellow-700 mt-1">
                      This will send an email notification to all {availableUsers.length} registered users.
                      Please review your message carefully before sending.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Subject */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
               
              </label>
              <input
                type="text"
                name="subject"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                placeholder="Enter email subject..."
                value={formData.subject}
                onChange={handleInputChange}
              />
              <div className="text-xs text-gray-500">
                {formData.subject.length} characters
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <MessageSquare className="w-4 h-4" />
                Message
              </label>
              <textarea
                name="message"
                className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none resize-none ${
                  isMessageLong ? 'border-yellow-400' : 'border-gray-300'
                }`}
                rows={8}
                placeholder="Type your email message here..."
                value={formData.message}
                onChange={handleInputChange}
              />
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <span className={isMessageLong ? 'text-yellow-600 font-medium' : 'text-gray-500'}>
                    {messageCharCount} / 5000 characters
                  </span>
                  {isMessageLong && (
                    <span className="text-yellow-600 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Getting long
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Sparkles className="w-3 h-3" />
                  <span>Pro tip: Keep messages clear and concise</span>
                </div>
              </div>
            </div>

            {/* Preview Section */}
            {(formData.subject || formData.message) && (
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Preview
                </h3>
                <div className="space-y-2">
                  <div className="text-xs text-gray-500">Subject:</div>
                  <div className="text-sm font-medium text-gray-900">
                    {formData.subject || '(No subject)'}
                  </div>
                  <div className="text-xs text-gray-500 mt-2">Message:</div>
                  <div className="text-sm text-gray-700 whitespace-pre-wrap">
                    {formData.message || '(No message)'}
                  </div>
                </div>
              </div>
            )}

            {/* Form Data Summary (Debug/Info) */}
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <Info className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-semibold text-blue-900">Form Data Summary</span>
              </div>
              <div className="text-xs text-blue-800 space-y-1">
                <div>Recipient Type: <span className="font-mono">{formData.recipientType}</span></div>
                {formData.recipientType === 'single' && (
                  <div>Recipient: <span className="font-mono">{formData.singleEmail || 'Not set'}</span></div>
                )}
                <div>Subject: <span className="font-mono">{formData.subject.substring(0, 50)}{formData.subject.length > 50 ? '...' : ' (empty)'}</span></div>
                <div>Message Length: <span className="font-mono">{formData.message.length} characters</span></div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={isSending}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-orange-700 hover:to-indigo-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Notification
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-all duration-200 flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Reset
              </button>
            </div>
          </form>
        </div>

        {/* Additional Info Card */}
        <div className="mt-6 bg-white rounded-lg p-4 shadow-md border border-gray-100">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Info className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-sm text-gray-600">
              <p className="font-medium text-gray-700">Email Notification Guidelines:</p>
              <ul className="mt-1 space-y-1 list-disc list-inside">
                <li>Keep your message clear and professional</li>
                <li>Avoid sending too many notifications to prevent spam</li>
                <li>All emails are logged for compliance purposes</li>
                <li>Users can unsubscribe from notifications</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Import Eye icon if not already imported
import { Eye } from 'lucide-react';

export default EmailComposer;