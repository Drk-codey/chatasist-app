import React from 'react';
import { Bot } from 'lucide-react';
import { PiNotepadFill } from "react-icons/pi";

const AiAssistchat = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100  w-[85%] h-fit object-cover mx-auto">
      {/* Chat Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">AI Assistant</h4>
            <p className="text-xs text-green-500 flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
              Online
            </p>
          </div>
        </div>
        <div className="flex space-x-1">
          <div className="w-3 h-3 bg-red-400 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
          <div className="w-3 h-3 bg-green-400 rounded-full"></div>
        </div>
      </div>
      
      {/* Chat Messages */}
      <div className="space-y-4 max-h-64 overflow-hidden">
        {/* User Message */}
        <div className="flex justify-end">
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-3 rounded-2xl rounded-tr-md max-w-xs shadow-sm">
            <p className="text-sm">I'm looking for a new laptop for both school and heavy use.</p>
          </div>
          {/* <div className="w-8 h-8 mr- bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />  
          </div> */}
        </div>
        
        {/* Bot Response */}
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
            <Bot className="w-4 h-4 text-gray-600" />
          </div>
          <div className="flex-1">
            <div className="bg-gray-50 p-3 rounded-2xl rounded-tl-md shadow-sm">
              <p className="text-sm text-gray-800 mb-2">
                I'd be happy to help! Could you tell me a bit about what you'll be using it for?
              </p>
            </div>
            <div className="mt-2 justify-end flex gap-2">
              <button className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-2 rounded-full text-xs font-medium hover:shadow-md transition-all">
                Show me options
              </button>
              <div className="w-8 h-8 mr- bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />  
              </div>
            </div>
          </div>
        </div>
        
        {/* Typing Indicator */}
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
            <Bot className="w-4 h-4 text-gray-600" />
          </div>
          <div className="bg-gray-50 p-3 rounded-2xl rounded-tl-md shadow-sm">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
 
export default AiAssistchat;
 