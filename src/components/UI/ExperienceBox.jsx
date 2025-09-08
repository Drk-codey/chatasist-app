import React from 'react';
import WorkflowMock from './WorkflowMock';
import AnalyticsChart from './AnalyticsChart';
import MediaGrid from './MediaGrid';

 
const ExperienceBox = ({title, text, bgColor, boxImage, WorkflowTrue, AnalyticsTrue, MediaGridTrue}) => {
  return (
    <div className='w-full h-full pt-10 pb-4 px-6 rounded-t-3xl bg-gray-500/5 border'>
      <div className={`w-10 h-10 rounded-md ${bgColor} flex items-center justify-center `}>
        {/* <img src={boxImage} alt="Experience Icon" className="w-6 h-6" /> */}
        {boxImage}
      </div>
      <h2 className='text-xl font-bold my-3'>{title}</h2>
      <p className='mb-8 text-gray-500 font-normal'>{text}</p>
      {/* Image or illustration for the experience box */}
      <div className='h-56 w-full overflow-clip rounded-b-3xl'>
        {WorkflowTrue && <WorkflowMock />}
        {MediaGridTrue && <MediaGrid />}
        {AnalyticsTrue && <AnalyticsChart />}
        {/* <img src={boxImage} alt="" className=' border' /> */}
      </div>
    </div>
  )
}
 
export default ExperienceBox;
 