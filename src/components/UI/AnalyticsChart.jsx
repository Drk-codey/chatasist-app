import React from 'react';
import { Shield } from 'lucide-react';
 
const AnalyticsChart = () => {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-purple-700">Security Score</span>
        <span className="text-xs font-bold text-purple-800">98%</span>
      </div>
      <div className="flex items-end space-x-1 h-16 mb-2">
        <div className="bg-gradient-to-t from-purple-500 to-purple-400 rounded-t w-3 h-10 shadow-sm"></div>
        <div className="bg-gradient-to-t from-purple-600 to-purple-500 rounded-t w-3 h-14 shadow-sm"></div>
        <div className="bg-gradient-to-t from-purple-500 to-purple-400 rounded-t w-3 h-8 shadow-sm"></div>
        <div className="bg-gradient-to-t from-purple-700 to-purple-600 rounded-t w-3 h-16 shadow-sm"></div>
        <div className="bg-gradient-to-t from-purple-500 to-purple-400 rounded-t w-3 h-12 shadow-sm"></div>
        <div className="bg-gradient-to-t from-purple-600 to-purple-500 rounded-t w-3 h-9 shadow-sm"></div>
      </div>
      <div className="flex items-center space-x-2">
        <Shield className="w-3 h-3 text-purple-600" />
        <span className="text-xs text-purple-700">GDPR Compliant</span>
      </div>
    </div>
  );
}
 
export default AnalyticsChart;
 