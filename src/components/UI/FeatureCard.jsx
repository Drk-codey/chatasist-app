import React from "react";

export default function FeatureCard({ title, text, icon }) {
  return (
    <div className={`p-6 bg-white rounded-lg shadow hover:shadow-lg transition}`}>
      <div className="flex items-center space-x-2 mb-4">
        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <span>{icon}</span>
        </div>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <div className="w-full md:w-3/4">
        <p className="text-xs font-medium text-gray-500 mt-2">{text}</p>
      </div>
    </div>
  );
}
