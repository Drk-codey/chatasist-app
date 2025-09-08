import React from "react";
import cloudImage from "../assets/img/cloud-bg.png";
import { ArrowRightCircle, Star, Cloud, Circle } from 'lucide-react';
import { IoFlower } from "react-icons/io5";
import { GiLotusFlower, GiCrags  } from "react-icons/gi";
import { MdOutlineStackedBarChart } from "react-icons/md";
import { TbTopologyStarRing3 } from "react-icons/tb";

import Iphone from "./UI/Iphone";

export default function Hero() {
  // Map icon names to actual components
  const iconComponents = {
    Cloud: Cloud,
    Circle: Circle,
    IoFlower: IoFlower,
    GiLotusFlower: GiLotusFlower,
    MdOutlineStackedBarChart: MdOutlineStackedBarChart,
    GiCrags: GiCrags,
    TbTopologyStarRing3: TbTopologyStarRing3,
  };

  const companys = [
    {
      name: "Netzsches",
      image: "IoFlower",
      imageStyle: "text-purple-600"
    },
    {
      name: "Epicurious",
      image: "MdOutlineStackedBarChart",
      imageStyle: "text-blue-400"
    },
    {
      name: "CloudWatch",
      image: "Cloud",
      imageStyle: "text-gray-500"
    },
    {
      name: "Acme Corp",
      image: "GiLotusFlower",
      imageStyle: "text-yellow-400"
    },
    {
      name: "Polymoth",
      image: "TbTopologyStarRing3",
      imageStyle: "text-purple-400"
    },
    {
      name: "Craftgram",
      image: "GiCrags",
      imageStyle: "text-red-400"
    },
  ]

  return (
    <section className="relative top-0 min-h-dvh bg-gradient-to-b from-purple-200 to-white text-center py-16 px-6">
        <div className="absolute top-0 right-0 size-full opacity-30 pointer-events-none">
          <img src={cloudImage} alt="" className="size-full max-md:object-cover transform rotate-180" />
        </div>
      <div className="max-w-7xl flex flex-col lg:flex-row content-center items-center lg:text-left space-y-8 md:space-x-12 mx-auto">
        <div className="w-full lg:w-1/2 flex flex-col items-center space-y-9 mb-6 md:mb-0 lg:items-start">
          <div className="flex items-center justify-center space-x-2">
            <div className="flex justify-center mb-3 max-md:mt-4 max-lg:mt-8 lg:ml-5">
              <div className="flex items-center justify-center relative">              
                {/* Left semicircle with 3 stars */}
                <div className="absolute -left-3 flex flex-col justify-between h-[78px]">
                  <Star className="w-5 h-5 text-yellow-400 fill-current self-end transform -translate-x-1 -rotate-12" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current self-end transform -translate-x-3 rotate-6" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current self-end transform -translate-x-1 rotate-12" />
                </div>
                
                {/* Text badge */}
                <div className="bg-purple-100 px-4 py-2 rounded-full mx-2">
                  <p className="text-sm font-semibold text-purple-700">BEST AI TOOL IN 2024</p>
                </div>
                
                {/* Right semicircle with 3 stars */}
                <div className="absolute -right-3 flex flex-col justify-between h-[78px]">
                  <Star className="w-5 h-5 text-yellow-400 fill-current transform translate-x-1 -rotate-12" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current transform translate-x-3 rotate-6" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current transform translate-x-1 rotate-12" />
                </div>
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mt-4 leading-tight mb-6">
            Transform business <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
            with AI.
            </span> 
          </h1>
          <p className="text-gray-600 text-xl font-bold max-w-xl">
            AI empowers businesses to make smarter decisions and stay ahead in a competitive market.
          </p>
          <a
            href="#"
            className="flex items-center gap-1 mt-8 bg-purple-600 text-white px-6 py-3 rounded-3xl hover:bg-purple-700 transition-all duration-300"
          >
            Get 14 Days Free Trial
            <span>
              <ArrowRightCircle />
            </span>
          </a>
        </div>

         <div className="lg:w-1/2 flex justify-center">
            <div className="relative">
              <Iphone />
            </div>
          </div>
      </div>

      <p className="text-sm font-semibold text-gray-500 mt-14">Trusted by 10,000+ founders & business owners.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-6 items-center opacity-80">

        {companys.map((company, index) => {
          const IconComponent = iconComponents[company.image];
          return (
            <div key={index} className="flex items-center space-x-2">
              {IconComponent && <IconComponent className={`w-6 h-6 ${company.imageStyle}`} />}
              <span key={index} className="text-lg md:text-2xl font-semibold text-gray-500">{company.name}</span>
            </div>
          );
        })}

      </div>
    </section>
  );
}
