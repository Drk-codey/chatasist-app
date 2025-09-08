import React from 'react';
import Button from './Button';
 
const FeatureMessage = ({title, text}) => {
  return (
    <div className='w-full md:w-1/2 p-6 flex flex-col items-center justify-center lg:items-start text-center text- lg:text-start space-y-6'>
      <h1 className='text-3xl md:text-4xl font-bold'>{title}</h1>
      <p className="text-gray-600 font-semibold max-w-xl">{text}</p>
      <Button title='Get Started Now'colorClass='border' />
    </div>
  )
}
 
export default FeatureMessage;
 