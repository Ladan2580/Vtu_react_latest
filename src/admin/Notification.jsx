import React, { useState } from 'react';
import { Send, Bell, AlertCircle, CheckCircle, XCircle, Info, Clock, Users, Sparkles } from 'lucide-react';

const AdminNotifier = () => {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [type, setType] = useState('info');
  const [duration, setDuration] = useState(5000);
  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState('');
  const [preview, setPreview] = useState(false);

  const sendNotification = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMsg('');

    try {
      const response = await fetch('http://127.0.0.1:8000/services/admin_notification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title,
          message: message,
          type: type,
          duration: duration
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setResponseMsg('success');
        setTitle('');
        setMessage('');
        setTimeout(() => setResponseMsg(''), 3000);
      } else {
        setResponseMsg('error');
      }
    } catch (error) {
      setResponseMsg('error');
    } finally {
      setLoading(false);
    }
  };

  const getTypeStyles = () => {
    switch(type) {
      case 'success':
        return {
          bg: 'from-green-500 to-green-600',
          border: 'border-green-200',
          icon: <CheckCircle className="text-green-600" size={24} />,
          gradient: 'from-green-50 to-green-100'
        };
      case 'warning':
        return {
          bg: 'from-yellow-500 to-yellow-600',
          border: 'border-yellow-200',
          icon: <AlertCircle className="text-yellow-600" size={24} />,
          gradient: 'from-yellow-50 to-yellow-100'
        };
      case 'error':
        return {
          bg: 'from-red-500 to-red-600',
          border: 'border-red-200',
          icon: <XCircle className="text-red-600" size={24} />,
          gradient: 'from-red-50 to-red-100'
        };
      default:
        return {
          bg: 'from-blue-500 to-blue-600',
          border: 'border-blue-200',
          icon: <Info className="text-blue-600" size={24} />,
          gradient: 'from-blue-50 to-blue-100'
        };
    }
  };

  const typeStyles = getTypeStyles();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg mb-6">
            <Bell className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Notification Center
          </h1>
          <p className="text-gray-600 text-lg">
            Send real-time notifications to all active users
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className={`bg-gradient-to-r ${typeStyles.bg} px-6 py-4`}>
              <h2 className="text-white text-xl font-semibold flex items-center gap-2">
                <Send size={20} />
                Create Notification
              </h2>
            </div>

            <form onSubmit={sendNotification} className="p-6 space-y-6">
              {/* Notification Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Notification Type
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { value: 'info', label: 'Info', icon: Info, color: 'blue' },
                    { value: 'success', label: 'Success', icon: CheckCircle, color: 'green' },
                    { value: 'warning', label: 'Warning', icon: AlertCircle, color: 'yellow' },
                    { value: 'error', label: 'Error', icon: XCircle, color: 'red' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setType(option.value)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200 ${
                        type === option.value
                          ? `bg-${option.color}-50 border-2 border-${option.color}-500 shadow-md`
                          : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                      }`}
                    >
                      <option.icon 
                        size={20} 
                        className={type === option.value ? `text-${option.color}-600` : 'text-gray-400'}
                      />
                      <span className={`text-xs font-medium ${
                        type === option.value ? `text-${option.color}-700` : 'text-gray-600'
                      }`}>
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                  placeholder="e.g., System Maintenance Update"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none"
                  placeholder="Write your notification message here..."
                />
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Clock size={14} className="inline mr-1" />
                  Display Duration
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { value: 3000, label: '3s' },
                    { value: 5000, label: '5s' },
                    { value: 8000, label: '8s' },
                    { value: 10000, label: '10s' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setDuration(option.value)}
                      className={`py-2 px-4 rounded-lg font-medium transition-all ${
                        duration === option.value
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Send Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full relative overflow-hidden group bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send to All Users
                      <Users size={16} />
                    </>
                  )}
                </span>
              </button>

              {/* Response Message */}
              {responseMsg === 'success' && (
                <div className="animate-in slide-in-from-top-2 fade-in duration-300 bg-green-50 border border-green-200 rounded-xl p-3">
                  <div className="flex items-center gap-2 text-green-700">
                    <CheckCircle size={18} />
                    <span className="text-sm font-medium">Notification sent successfully!</span>
                  </div>
                </div>
              )}
              
              {responseMsg === 'error' && (
                <div className="animate-in slide-in-from-top-2 fade-in duration-300 bg-red-50 border border-red-200 rounded-xl p-3">
                  <div className="flex items-center gap-2 text-red-700">
                    <XCircle size={18} />
                    <span className="text-sm font-medium">Failed to send. Please try again.</span>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Preview Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden sticky top-4">
              <div className="bg-gradient-to-r from-gray-700 to-gray-800 px-6 py-4">
                <h2 className="text-white text-xl font-semibold flex items-center gap-2">
                  <Sparkles size={20} />
                  Live Preview
                </h2>
              </div>

              <div className="p-6">
                <p className="text-sm text-gray-500 mb-4">How users will see your notification:</p>
                
                <div className="relative">
                  <button
                    onClick={() => setPreview(!preview)}
                    className="text-sm text-indigo-600 hover:text-indigo-700 mb-4 flex items-center gap-1"
                  >
                    {preview ? 'Hide Preview' : 'Show Preview'}
                  </button>

                  {preview && (
                    <div className={`bg-gradient-to-r ${typeStyles.gradient} border ${typeStyles.border} rounded-xl p-4 shadow-lg animate-in slide-in-from-top-4 fade-in duration-300`}>
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0">
                          {typeStyles.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-800 text-lg mb-1">
                            {title || 'Sample Title'}
                          </h3>
                          <p className="text-gray-600 text-sm">
                            {message || 'Your notification message will appear here'}
                          </p>
                        </div>
                        <button className="text-gray-400 hover:text-gray-600">
                          ✕
                        </button>
                      </div>
                      <div className="mt-3 h-1 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full animate-progress" style={{ width: '100%' }} />
                      </div>
                    </div>
                  )}

                  {!preview && (
                    <div className="text-center py-12 px-4 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                      <Bell size={48} className="mx-auto text-gray-300 mb-3" />
                      <p className="text-gray-400 text-sm">
                        Click "Show Preview" to see how your notification will look
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Stats Card */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">Quick Stats</h3>
                <Users size={20} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-90">Active Users</span>
                  <span className="font-bold text-xl">1,234</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-90">Notifications Today</span>
                  <span className="font-bold text-xl">47</span>
                </div>
                <div className="h-2 bg-white/20 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-white rounded-full w-3/4" />
                </div>
                <p className="text-xs text-center opacity-75 mt-3">
                  Real-time delivery • Instant popup
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          from { width: 100%; }
          to { width: 0%; }
        }
        .animate-progress {
          animation: progress 5s linear forwards;
        }
        @keyframes slide-in-from-top-4 {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-in {
          animation: slide-in-from-top-4 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default AdminNotifier;