import React from 'react';
 
const VoiceSupport = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-semibold text-gray-900">Voice Assistant</h4>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-green-600 font-medium">Listening</span>
        </div>
      </div>
      
      {/* Voice Waveform */}
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-end space-x-1 h-16">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="bg-gradient-to-t from-green-400 to-green-500 rounded-full w-1 animate-pulse"
              style={{ 
                height: `${Math.sin(i * 0.5) * 20 + 30}px`,
                animationDelay: `${i * 0.1}s`
              }}
            ></div>
          ))}
        </div>
      </div>
      
      <div className="space-y-3 text-sm text-gray-600">
        <div className="flex items-center space-x-3 p-2 bg-green-50 rounded-lg">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span>AI-powered voice recognition</span>
        </div>
        <div className="flex items-center space-x-3 p-2 bg-blue-50 rounded-lg">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          <span>Natural text-to-speech conversion</span>
        </div>
        <div className="flex items-center space-x-3 p-2 bg-purple-50 rounded-lg">
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          <span>Multi-language voice support</span>
        </div>
      </div>
      
      <button className="mt-4 w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-2 px-4 rounded-lg font-medium hover:shadow-md transition-all">
        Try Voice Feature →
      </button>
    </div>
          // </div>  
  )
}
 
export default VoiceSupport;
 