import React from 'react';

const EventCard = ({ event, onJoin }) => {
  const handleClick = () => {
    onJoin(event.id);
  };

  return (
    <div className="bg-white overflow-hidden shadow-lg rounded-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
      {/* Image Placeholder */}
      <div className="w-full h-40 sm:h-48 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 flex items-center justify-center overflow-hidden">
        <div className="text-white text-center">
          <p className="text-3xl">🎭</p>
          <p className="text-xs mt-2">Event Image</p>
        </div>
      </div>
      
      <div className="p-4 sm:p-5 flex flex-col flex-grow">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-shrink-0 bg-orange-100 rounded-full p-2">
            <span className="text-lg font-bold text-orange-600">{event.id}</span>
          </div>
          <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">{event.date}</span>
        </div>
        
        <h3 className="text-sm sm:text-base font-bold text-gray-900 line-clamp-2 mb-1">{event.title}</h3>
        <p className="text-xs sm:text-sm text-gray-600 mb-2">{event.location}</p>
        <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 flex-grow">{event.description}</p>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <button 
            onClick={handleClick}
            className="w-full inline-flex items-center justify-center px-4 py-2 rounded-full shadow-md text-white font-semibold text-xs sm:text-sm bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 active:shadow-inner focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all duration-200 hover:shadow-lg"
          >
            Join Event
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;