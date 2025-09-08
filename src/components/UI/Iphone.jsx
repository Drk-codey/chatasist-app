import { BatteryFullIcon, SignalIcon, Wifi, Bot } from 'lucide-react';
import React from 'react';
 
const Iphone = () => {
  const avatar = "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"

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
          <div className='flex items-center gap-1'>
            <SignalIcon className='size-4' />
            <Wifi className='size-4' />
            <BatteryFullIcon className='size-4' />
            {/* <div className="w-6 h-3 bg-black rounded-sm"></div> */}
          </div>
        </div>
        
        {/* Chat interface */}
        <div className="p-4 h-full bg-gray-50">
          <div className="space-y-4">
            {/* User message */}
            <div className="flex justify-end">
              <div className="bg-blue-500 text-white p-3 rounded-2xl rounded-tr-md max-w-xs">
                <p className="text-sm">Hi there! How are you?</p>
              </div>
              <div className="w-8 h-8 rounded-full ml-3 flex-shrink-0 flex items-center justify-center overflow-clip">
                <img src={avatar} alt="" className='object-cover' />
              </div>
            </div>
            
            {/* Bot message */}
            <div className="flex">
              <div className="w-8 h-8 bg-purple-500 rounded-full mr-3 flex-shrink-0 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-white p-3 rounded-2xl rounded-tl-md shadow-sm max-w-xs">
                <p className="text-sm text-gray-800">We should catch up soon!</p>
              </div>
            </div>
            
            {/* Bot message */}
            <div className="flex">
              <div className="w-8 h-8 bg-purple-500 rounded-full mr-3 flex-shrink-0 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-white p-3 rounded-2xl rounded-tl-md shadow-sm max-w-xs">
                <p className="text-sm text-gray-800">Absolutely! Let me know where you're free, and we'll make it happen. Looking forward to it! 😊</p>
              </div>
            </div>

            {/* User message */}
            <div className="flex justify-end">
              <div className="bg-blue-500 text-white p-3 rounded-2xl rounded-tr-md max-w-xs">
                <p className="text-sm">Alright, Thanks.</p>
              </div>
              <div className="w-8 h-8 rounded-full ml-3 flex-shrink-0 flex items-center justify-center overflow-clip">
                <img src={avatar} alt="" className='object-cover' />
              </div>
            </div>

             {/* Bot message */}
             <div className="flex">
              <div className="w-8 h-8 bg-purple-500 rounded-full mr-3 flex-shrink-0 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-white p-3 rounded-2xl rounded-tl-md shadow-sm max-w-xs">
                <p className="text-sm text-gray-800">You are welcome</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>  
  )
}
 
export default Iphone;
 