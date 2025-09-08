import React from 'react';
 
const SetimentMonitor = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-semibold text-gray-900">Sentiment Monitor</h4>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-xs text-green-600 font-medium">Active</span>
        </div>
      </div>
      
      {/* Sentiment Indicators */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="text-2xl mb-1">😊</div>
          <div className="text-xs font-medium text-green-700">Positive</div>
          <div className="text-lg font-bold text-green-600">72%</div>
        </div>
        <div className="text-center p-3 bg-yellow-50 rounded-lg">
          <div className="text-2xl mb-1">😐</div>
          <div className="text-xs font-medium text-yellow-700">Neutral</div>
          <div className="text-lg font-bold text-yellow-600">21%</div>
        </div>
        <div className="text-center p-3 bg-red-50 rounded-lg">
          <div className="text-2xl mb-1">😔</div>
          <div className="text-xs font-medium text-red-700">Negative</div>
          <div className="text-lg font-bold text-red-600">7%</div>
        </div>
      </div>
      
      {/* Recent Analysis */}
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">😊</span>
            </div>
            <span className="text-sm text-gray-700">"Great service!"</span>
          </div>
          <span className="text-xs font-medium text-green-600">+0.8</span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">😐</span>
            </div>
            <span className="text-sm text-gray-700">"Need more info"</span>
          </div>
          <span className="text-xs font-medium text-yellow-600">0.0</span>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">Overall Satisfaction</span>
          <span className="text-sm font-bold text-green-600">94.2%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div className="bg-gradient-to-r from-green-400 to-green-500 h-2 rounded-full" style={{ width: '94.2%' }}></div>
        </div>
      </div>
    </div>
  )
}
 
export default SetimentMonitor;
 