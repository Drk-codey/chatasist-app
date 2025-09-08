import React from "react";
import PriceCard from "./UI/PriceCard";
import { Check } from 'lucide-react';


export default function Pricing() {
  const plans = [
      {
        name: "Standard",
        price: "$199",
        period: "month",
        description: "Great for small teams and startups looking to get started with AI-powered customer service.",
        features: [
          "Up to 1,000 conversations/month",
          "Basic chatbot customization",
          "Email support",
          "Standard integrations"
        ],
        buttonText: "Buy This Package",
        buttonStyle: "bg-white text-gray-900 border border-gray-300 hover:bg-gray-50"
      },
      {
        name: "Premium", 
        price: "$250",
        period: "month",
        description: "Perfect for growing businesses that need advanced features and priority support.",
        features: [
          "Up to 10,000 conversations/month", 
          "Advanced bot personality",
          "Priority support",
          "All integrations",
          "Analytics dashboard"
        ],
        buttonText: "Buy This Package", 
        buttonStyle: "bg-black text-white hover:bg-gray-800",
        popular: true
      },
      {
        name: "Enterprise",
        price: "$399", 
        period: "month",
        description: "For large organizations requiring custom solutions and dedicated account management.",
        features: [
          "Unlimited conversations",
          "Custom bot development", 
          "Dedicated account manager",
          "Custom integrations",
          "Advanced analytics",
          "24/7 phone support"
        ],
        buttonText: "Buy This Package",
        buttonStyle: "bg-purple-600 text-white hover:bg-purple-700"
      }
    ];

  return (
    <section
      id="pricing"
      className=" py-32 bg-white min-h-dvh"
    >
      <div className="flex flex-col items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        

        <h2 className="text-4l lg:text-5xl font-bold text-center">
          Plans to power your growth.
        </h2>
        <p className="pt-6 pb-12 font-semibold text-gray-600">
          We offer flexible plans tailored to fuel your business's growth at every
          stage
        </p>

        <div className="pricing-plans w-fit flex gap-1 p-2 bg-gray-200 rounded-full">
          <p className="text-white py-2 px-5 bg-purple-600 rounded-full">
            Monthly
          </p>
          <p className="p-2 rounded-full">Annual</p>
          <p className="text-white py-2 px-5 bg-black rounded-full">SAVE 20%</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-16 px-4 sm:px-0">
          {plans.map((plan, index) => (
            <div key={index} className={`flex flex-col items-center rounded-2xl p-8 ${plan.popular ? 'bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-200' : index === 2 ? 'bg-gradient-to-br from-purple-50 to-pink-50' : 'bg-gray-50'} relative`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600">/{plan.period}</span>
                </div>
                <p className="text-gray-600 text-sm">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 px-6 mt-auto rounded-lg font-semibold transition-all duration-300 ${plan.buttonStyle}`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
