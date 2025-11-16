import React, { useState } from 'react';

const ProfessionalEventsPage = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Professional HRMS Events Data
  const professionalEvents = [
    {
      id: 1,
      title: 'Annual HR Leadership Summit 2024',
      location: 'San Francisco Conference Center',
      description: 'Join industry leaders for insights on modern HR practices, talent management, and organizational development strategies.',
      date: 'March 15-16, 2024',
      category: 'upcoming',
      type: 'Conference',
      attendees: '250+',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Global Talent Acquisition Workshop',
      location: 'New York Business Hub',
      description: 'Master the art of talent sourcing, employer branding, and recruitment marketing in the digital age.',
      date: 'April 5, 2024',
      category: 'upcoming',
      type: 'Workshop',
      attendees: '100+',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Employee Wellness & Engagement Symposium',
      location: 'Chicago Lakeside Center',
      description: 'Explore innovative approaches to employee wellbeing, mental health support, and engagement metrics.',
      date: 'February 20, 2024',
      category: 'past',
      type: 'Symposium',
      attendees: '180+',
      image: 'https://images.unsplash.com/photo-1551836026-d5c88ac5c73d?w=400&h=200&fit=crop'
    },
    {
      id: 4,
      title: 'HR Technology Innovation Expo',
      location: 'Austin Convention Center',
      description: 'Discover cutting-edge HR tech solutions, AI tools, and automation platforms transforming workplaces.',
      date: 'January 12, 2024',
      category: 'past',
      type: 'Expo',
      attendees: '300+',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=200&fit=crop'
    }
  ];

  const filteredEvents = activeTab === 'all' 
    ? professionalEvents 
    : professionalEvents.filter(event => event.category === activeTab);

  const handleJoinEvent = (eventId, eventTitle) => {
    alert(`Successfully registered for: ${eventTitle}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)}></div>
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
            <div className="absolute top-0 right-0 -mr-12 pt-4">
              <button onClick={() => setSidebarOpen(false)} className="ml-1 flex items-center justify-center h-10 w-10 rounded-full bg-white">
                <span className="sr-only">Close sidebar</span>
                <svg className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
              <div className="flex-shrink-0 flex items-center px-4">
                <div className="bg-orange-500 text-white p-2 rounded">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h1 className="ml-3 text-lg font-bold text-gray-900">HRMS Pro</h1>
              </div>
              <nav className="mt-8 px-4 space-y-1">
                {['Dashboard', 'Chat', 'Events', 'Employees', 'Recognition', 'Feed', 'Profile', 'Settings'].map((item) => (
                  <a key={item} href="#" className={`group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                    item === 'Events' 
                      ? 'bg-orange-100 text-orange-600 border-l-4 border-orange-500' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}>
                    {item}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}

      <div className="flex">
        {/* Desktop Sidebar */}
        <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
          <div className="flex-1 flex flex-col min-h-0 bg-white border-r border-gray-200">
            <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
              <div className="flex items-center px-4">
                <div className="bg-orange-500 text-white p-2 rounded">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h1 className="ml-3 text-lg font-bold text-gray-900">HRMS Pro</h1>
              </div>
              <nav className="mt-8 px-4 space-y-1">
                {['Dashboard', 'Chat', 'Events', 'Employees', 'Recognition', 'Feed', 'Profile', 'Settings'].map((item) => (
                  <a key={item} href="#" className={`group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                    item === 'Events' 
                      ? 'bg-orange-100 text-orange-600 border-l-4 border-orange-500' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}>
                    {item}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:pl-64 flex flex-col flex-1 w-full">
          {/* Mobile Header */}
          <div className="md:hidden bg-white shadow-sm border-b border-gray-200">
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center">
                <div className="bg-orange-500 text-white p-1.5 rounded">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h1 className="ml-2 text-base font-bold text-gray-900">HRMS Pro</h1>
              </div>
              <button 
                onClick={() => setSidebarOpen(true)}
                className="text-gray-500 hover:text-gray-600 focus:outline-none focus:text-gray-600"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          <main className="flex-1">
            <div className="py-4">
              <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">Events</h1>
                  </div>
                  <button className="mt-2 sm:mt-0 inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all duration-200">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Create Event
                  </button>
                </div>

                {/* Tab Navigation */}
                <div className="mt-4 border-b border-gray-200">
                  <nav className="-mb-px flex space-x-6 overflow-x-auto">
                    {['all', 'upcoming', 'past'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-xs transition-colors duration-200 ${
                          activeTab === tab
                            ? 'border-orange-500 text-orange-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        {tab !== 'all' && (
                          <span className="ml-1 bg-gray-100 text-gray-700 py-0.5 px-1.5 rounded text-xs">
                            {professionalEvents.filter(e => e.category === tab).length}
                          </span>
                        )}
                      </button>
                    ))}
                  </nav>
                </div>

                {/* Events Grid */}
                <div className="mt-4 grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
                  {filteredEvents.map((event) => (
                    <div key={event.id} className="bg-white overflow-hidden border border-gray-200 rounded-lg hover:shadow-sm transition-all duration-200">
                      <div className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-orange-100 text-orange-800">
                                {event.type}
                              </span>
                              <span className="text-xs text-gray-500">{event.date}</span>
                            </div>
                            <h3 className="text-sm font-semibold text-gray-900 mb-1">{event.title}</h3>
                            <div className="flex items-center text-xs text-gray-500 mb-2">
                              <svg className="flex-shrink-0 mr-1 h-3 w-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              </svg>
                              {event.location}
                            </div>
                            <p className="text-xs text-gray-600 leading-relaxed mb-3">{event.description}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-500">{event.attendees} attendees</span>
                              <button 
                                onClick={() => handleJoinEvent(event.id, event.title)}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all duration-200"
                              >
                                Join Event
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Empty State */}
                {filteredEvents.length === 0 && (
                  <div className="text-center py-8">
                    <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No events found</h3>
                    <p className="mt-1 text-xs text-gray-500">There are no {activeTab} events at the moment.</p>
                  </div>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalEventsPage;