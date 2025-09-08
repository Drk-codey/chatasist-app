import React from "react";

export default function TestimonialCard({ name, text }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <p className="text-sm text-gray-600">"{text}"</p>
      <p className="mt-4 font-medium">{name}</p>
    </div>
  );
}
