import React, { useState } from 'react';
import MobileSidebar from './MobileSidebar';
import EventCard from './EventCard';

const EventsPage = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Sample events data
  const events = [
    {
      id: 1,
      title: 'Wonder Girls 2010 Wonder Girls World Tour',
      location: 'San Francisco',
      description: "We'll give you (directly) weeded and made fun your way by the others.",
      category: 'all',
      date: '2010'
    },
    {
      id: 2,
      title: 'JN 2011 JN Worldwide Concert',
      location: 'Barcelona',
      description: 'Discrep y acceso a red intuito Pte y no te origen de ojona.',
      category: 'all',
      date: '2011'
    },
    {
      id: 3,
      title: '2011 Super Junior SM Team Live "10 World Tour"',
      location: 'New York City',
      description: 'Discrep y acceso a red intuito her pro tu origen this demo.',
      category: 'all',
      date: '2011'
    }
  ];

  const filteredEvents = activeTab === 'all' 
    ? events 
    : events.filter(event => event.category === activeTab);

  const handleJoinEvent = (eventId) => {
    alert(`Joining event ${eventId}`);
    // Here you would typically make an API call
  };

  const handleCreateEvent = () => {
    alert('Create Event button clicked');
    // Navigate to create event page or open modal
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Sidebar */}
      <MobileSidebar 
        isOpen={mobileSidebarOpen} 
        onClose={() => setMobileSidebarOpen(false)} 
      />

      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
        <div className="flex-1 flex flex-col min-h-0 bg-white border-r border-gray-200">
          <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
            <div className="flex items-center flex-shrink-0 px-4">
              <h1 className="text-xl font-bold text-gray-900">HRMS</h1>
            </div>
            <nav className="mt-8 flex-1 px-4 space-y-2">
              <a href="#dashboard" className="bg-gray-100 text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-gray-100 transition-colors duration-200">
                Dashboard
              </a>
              <a href="#chat" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200">
                Chat
              </a>
              <a href="#events" className="bg-blue-100 text-blue-600 group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200">
                Events
              </a>
              <a href="#employees" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200">
                Employees
              </a>
              <a href="#recognition" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200">
                Recognition
              </a>
              <a href="#feed" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200">
                Feed
              </a>
              <a href="#profile" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200">
                Profile
              </a>
              <a href="#settings" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200">
                Settings
              </a>
            </nav>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="md:pl-64 flex flex-col flex-1">
        {/* Mobile Header */}
        <div className="md:hidden bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
          <div className="flex items-center justify-between p-3 sm:p-4">
            <h1 className="text-lg sm:text-xl font-bold text-gray-900">HRMS</h1>
            <button 
              onClick={() => setMobileSidebarOpen(true)}
              className="text-gray-500 hover:text-gray-600 focus:outline-none focus:text-gray-600 p-1 rounded hover:bg-gray-100 transition-colors duration-200"
              aria-label="Open sidebar"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        <main className="flex-1 overflow-y-auto">
          <div className="py-4 sm:py-6">
            <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
              <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">Events</h1>
            </div>
            
            <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
              {/* Tab Navigation */}
              <div className="mt-4 sm:mt-6 border-b border-gray-200 overflow-x-auto">
                <nav className="-mb-px flex space-x-4 sm:space-x-8">
                  <button
                    onClick={() => setActiveTab('all')}
                    className={`whitespace-nowrap py-3 sm:py-4 px-1 border-b-2 font-medium text-xs sm:text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      activeTab === 'all'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setActiveTab('upcoming')}
                    className={`whitespace-nowrap py-3 sm:py-4 px-1 border-b-2 font-medium text-xs sm:text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      activeTab === 'upcoming'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    Upcoming
                  </button>
                  <button
                    onClick={() => setActiveTab('past')}
                    className={`whitespace-nowrap py-3 sm:py-4 px-1 border-b-2 font-medium text-xs sm:text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      activeTab === 'past'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    Past
                  </button>
                </nav>
              </div>

              {/* Events Grid */}
              <div className="mt-6 sm:mt-8 grid gap-4 sm:gap-5 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {filteredEvents.map((event) => (
                  <EventCard 
                    key={event.id} 
                    event={event} 
                    onJoin={handleJoinEvent}
                  />
                ))}
              </div>

              {/* Create Event Card */}
              <div className="mt-8 sm:mt-10 bg-white overflow-hidden shadow rounded-lg border-2 border-dashed border-gray-300">
                <div className="p-6 sm:p-8 text-center">
                  <svg className="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <h3 className="mt-3 sm:mt-4 text-base sm:text-lg font-medium text-gray-900">Make your own Event</h3>
                  <p className="mt-2 text-xs sm:text-sm text-gray-500 px-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                  <div className="mt-4 sm:mt-6">
                    <button 
                      onClick={handleCreateEvent}
                      className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-semibold rounded-full shadow-md text-white bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 active:shadow-inner focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all duration-200 hover:shadow-lg"
                    >
                      Create Events
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default EventsPage;