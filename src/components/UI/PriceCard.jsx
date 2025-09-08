import React from "react";

export default function PriceCard({ plan, price, highlighted, planDescription }) {
  return (
    <div
      className={`p-6 rounded-3xl shadow ${
        highlighted ? "bg-purple-100 border-2 border-purple-500" : "bg-white"
      }`}
    >
      <h3 className="font-semibold text-2xl pb-8">{plan}</h3>
      <p className="text-5xl font-bold">${price} <span className="text-lg ">/month</span> </p>
      <p className="font-semi py-6">{planDescription}</p>
      <a
        href="#"
        className="inline-block bg-purple-600 text-white px-4 py-2 rounded-3xl hover:bg-purple-700"
      >
        Buy this Premium Plan
      </a>
    </div>
  );
}
