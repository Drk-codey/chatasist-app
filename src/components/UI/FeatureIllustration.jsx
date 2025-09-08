import React from 'react';
import { FaArrowRight } from 'react-icons/fa6';
import { TiArrowRight } from 'react-icons/ti';
 
const FeatureIllustration = ({featureImage, }) => {
  return (
    <div className="w-full lg:w-1/2 h-[380px] min-md:border p-1 rounded-t-3xl rounded-b-3xl overflow-hidden relative">
      <img
        src={featureImage}
        alt="Feature Illustration"
        className="w-[80%] h-fit object-cover mt-9 mx-auto border"
      />
      <TiArrowRight />
      {/* <FaArrowRight /> */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500 to-transparent opacity-30"></div>
    </div>
  )
}
 
export default FeatureIllustration;
 