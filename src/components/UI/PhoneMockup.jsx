import React from 'react';
import { Bot } from 'lucide-react';

const PhoneMockup = () => {
  return (
    <div className="w-72 h-[580px] bg-black rounded-[3rem] p-2 shadow-2xl">
      <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
        {/* Status bar */}
        <div className="bg-white h-12 flex items-center justify-between px-6">
          <div className="flex items-center space-x-1">
            <div className="w-1 h-1 bg-black rounded-full"></div>
            <div className="w-1 h-1 bg-black rounded-full"></div>
            <div className="w-1 h-1 bg-black rounded-full"></div>
          </div>
          <div className="text-sm font-semibold">9:41</div>
          <div className="w-6 h-3 bg-black rounded-sm"></div>
        </div>
        
        {/* Chat interface */}
        <div className="p-4 h-full bg-gray-50">
          <div className="space-y-4">
            {/* User message */}
            <div className="flex justify-end">
              <div className="bg-blue-500 text-white p-3 rounded-2xl rounded-tr-md max-w-xs">
                <p className="text-sm">Hi there! How are you?</p>
              </div>
            </div>
            
            {/* Bot message */}
            <div className="flex">
              <div className="w-8 h-8 bg-purple-500 rounded-full mr-3 flex-shrink-0 flex items-center justify-center">
                {/* <div className="w-4 h-4 bg-white rounded-sm"></div> */}
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-white p-3 rounded-2xl rounded-tl-md shadow-sm max-w-xs">
                <p className="text-sm text-gray-800">We should catch up soon!</p>
              </div>
            </div>
            
            {/* Bot message */}
            <div className="flex">
              <div className="w-8 h-8 bg-purple-500 rounded-full mr-3 flex-shrink-0 flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm"></div>
              </div>
              <div className="bg-white p-3 rounded-2xl rounded-tl-md shadow-sm max-w-xs">
                <p className="text-sm text-gray-800">Absolutely! Let me know where you're free, and we'll make it happen. Looking forward to it! 😊</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default PhoneMockup;
 