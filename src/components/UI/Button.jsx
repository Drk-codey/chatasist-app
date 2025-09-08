import React from 'react';
 
const Button = ({title, colorClass}) => {
  return (
    <div className={`${colorClass} flex items-center w-fit px-4 py-2 rounded-3xl text-sm font-medium cursor-pointer hover:bg-gray-100 transition-all`}>   
      {title}
      <span className="border rounded-full p-1 ml-2 text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m0 0l-7-7m7 7l-7 7" />
        </svg>
      </span>
    </div>
  )
}
 
export default Button;
 