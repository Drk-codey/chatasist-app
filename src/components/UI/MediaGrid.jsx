import React from 'react';
 
const MediaGrid = () => {
  return (
    <div className='p-3 space-y-4 bg-white backdrop-blur-sm h-full rounded-lg border-gray-200'>

      <h2 className='font-semibold'>Image generation</h2>
      <div className="grid grid-cols-4 gap-3">
        <div className="aspect-square bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl p-3 flex items-center justify-center shadow-sm">
          <div className="w-6 h-6 bg-white/30 rounded backdrop-blur-sm flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-sm"></div>
          </div>
        </div>
        <div className="aspect-square bg-gradient-to-br from-pink-400 to-red-500 rounded-xl p-3 flex items-center justify-center shadow-sm">
          <div className="w-6 h-6 bg-white/30 rounded-full backdrop-blur-sm flex items-center justify-center">
            <div className="w-0 h-0 border-l-2 border-l-white border-y-2 border-y-transparent ml-0.5"></div>
          </div>
        </div>
        <div className="aspect-square bg-gradient-to-br from-green-400 to-blue-500 rounded-xl p-3 flex items-center justify-center shadow-sm">
          <div className="w-6 h-6 bg-white/30 rounded backdrop-blur-sm flex items-center justify-center">
            <div className="w-3 h-2 bg-white rounded-sm"></div>
          </div>
        </div>
        <div className="aspect-square bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-3 flex items-center justify-center shadow-sm">
          <div className="w-6 h-6 bg-white/30 rounded-full backdrop-blur-sm flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </div>

      <h3 className='text-sm font-medium'>Voice Recognition</h3>
      <div className="flex items-end space-x-1 overflow-clip">
          {[...Array(30)].map((_, i) => (
            <div 
              key={i}
              className="bg-gray-400 rounded-full w-1 animate-pulse"
              style={{ 
                height: `${Math.sin(i * 0.5) * 20 + 30}px`,
                animationDelay: `${i * 0.1}s`
              }}
            ></div>
          ))}
        </div>
    </div>
  )
}
 
export default MediaGrid;
 