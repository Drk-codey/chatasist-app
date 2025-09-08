import React from 'react';
import { BarChart3 } from 'lucide-react';
 
const AnalyticsDashboard = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-900">Analytics Dashboard</h4>
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-500">Live</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Active Users</span>
                <span className="text-lg font-bold text-purple-600">2,847</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Satisfaction Rate</span>
                <span className="text-sm font-bold text-green-600">94.2%</span>
              </div>
              
              {/* Mock chart */}
              <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-4 border border-gray-200">
                <div className="flex items-end justify-between space-x-1 h-20 mb-2">
                  {[...Array(12)].map((_, i) => (
                    <div 
                      key={i} 
                      className="bg-gradient-to-t from-purple-500 to-purple-400 rounded-t flex-1 shadow-sm" 
                      style={{ height: `${Math.random() * 70 + 30}%` }}
                    ></div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Jan</span>
                  <span>Dec</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-500 rounded-full flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">Response Time</span>
                </div>
                <span className="text-sm font-bold text-purple-600">0.8s</span>
              </div>
            </div>
          </div>
        // </div>
      // </div>
  )
}
 
export default AnalyticsDashboard;
 