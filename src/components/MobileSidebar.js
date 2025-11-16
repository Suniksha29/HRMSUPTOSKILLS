import React from 'react';

const MobileSidebar = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-gray-600 bg-opacity-75 transition-opacity duration-300"
        onClick={onClose}
        role="button"
        aria-label="Close sidebar"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
      />
      
      {/* Sidebar Panel */}
      <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white shadow-xl animate-slideIn">
        {/* Close Button */}
        <div className="absolute top-0 right-0 -mr-12 pt-2">
          <button
            type="button"
            className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white hover:bg-gray-700 transition-colors duration-200"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Sidebar Content */}
        <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
          <div className="flex-shrink-0 flex items-center px-4">
            <h1 className="text-xl font-bold text-gray-900">HRMS</h1>
          </div>
          <nav className="mt-8 px-4 space-y-2">
            <a 
              href="#dashboard" 
              onClick={onClose}
              className="bg-gray-100 text-gray-900 group flex items-center px-3 py-2 text-base font-medium rounded-md hover:bg-gray-200 transition-colors duration-200 active:bg-gray-300"
            >
              Dashboard
            </a>
            <a 
              href="#chat" 
              onClick={onClose}
              className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 active:bg-gray-100"
            >
              Chat
            </a>
            <a 
              href="#events" 
              onClick={onClose}
              className="bg-blue-100 text-blue-600 group flex items-center px-3 py-2 text-base font-medium rounded-md hover:bg-blue-200 transition-colors duration-200 active:bg-blue-300"
            >
              Events
            </a>
            <a 
              href="#employees" 
              onClick={onClose}
              className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 active:bg-gray-100"
            >
              Employees
            </a>
            <a 
              href="#recognition" 
              onClick={onClose}
              className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 active:bg-gray-100"
            >
              Recognition
            </a>
            <a 
              href="#feed" 
              onClick={onClose}
              className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 active:bg-gray-100"
            >
              Feed
            </a>
            <a 
              href="#profile" 
              onClick={onClose}
              className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 active:bg-gray-100"
            >
              Profile
            </a>
            <a 
              href="#settings" 
              onClick={onClose}
              className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 active:bg-gray-100"
            >
              Settings
            </a>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default MobileSidebar;