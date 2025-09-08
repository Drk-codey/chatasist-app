import React from "react";
import phoneMockup from "../assets/img/phone-mockup.png";
import Button from "./UI/Button";

const CTO = () => {
  return (
    <section className="py-28 bg-white">
      <div className="relative flex flex-col sm:flex-row px-6 w-[95%] max-w-7xl h-auto md:h-[32rem] mx-auto rounded-3xl bg-purple-600 overflow-hidden">

        {/* Left content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center sm:items-start md:pl-8 text-white py-12 z-40">
          <h2 className="text-4xl md:text-5xl font-semibold leading-snug">
            Work faster with <br /> Chatassist AI.
          </h2>
          <p className="mt-6 mb-10 text-lg md:text-base opacity-90">
            ChatAssist AI is designed to revolutionize how <br />
            businesses operate, helping teams work.
          </p>
          <Button
            title="Get 14 Days Free Trial"
            colorClass="bg-white text-black"
          />
        </div>

        {/* Right content (phone mockup) */}
        <div className="w-full md:w-1/2 absolute right-0 top-0 sm:relative flex items-center justify-center">
          {/* Gradient overlay for depth */}          
          <div className="absolute inset-0 w-full h-full sm:invisible z-20 bg-gradient-to-b from-red-500 to-transparent opacity-20 rounded-3xl"></div>
          <div className="relative w-[100%] sm:w-[85%] sm:max-w-sm md:max-w-md lg:max-w-lg">
            {/* Phone mockup */}
            <img
              src={phoneMockup}
              alt="Phone Mockup"
              className="relative z-10 lg:top-50 lg:mt-[400px] w-full h-auto sm:scale-110 lg:scale-150 object-contain drop-shadow-2xl opacity-50 sm:opacity-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTO;
