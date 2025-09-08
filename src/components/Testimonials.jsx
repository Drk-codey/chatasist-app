import React from "react";
import TestimonialCard from "./UI/TestimonialCard";
import { Star } from 'lucide-react';

  const testimonials = [
    {
      name: "David Smith",
      role: "CEO, TechCorp",
      content: "Chatasist made every interaction meaningful. We saw increased user engagement by 90% and won customer satisfaction in their first month.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    },
    {
      name: "Sarah Johnson", 
      role: "Marketing Director",
      content: "The support team consistently went above and beyond. Making our sales and ensuring it feels like face-to-face conversations.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    },
    {
      name: "Mike Chen",
      role: "Product Manager", 
      content: "Chatasist helped us improve customer service efficiency and our team loved how intuitive the system is.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    },
    {
      name: "Emily Davis",
      role: "Customer Success",
      content: "The analytics dashboard is amazing. We quickly improved Chatasist's ability to help customers, making each chat more effective.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    },
    {
      name: "Sarah Johnson", 
      role: "Marketing Director",
      content: "The support team consistently went above and beyond. Making our sales and ensuring it feels like face-to-face conversations.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    },
    {
      name: "Mike Chen",
      role: "Product Manager", 
      content: "Chatasist helped us improve customer service efficiency and our team loved how intuitive the system is.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    },{
      name: "Sarah Johnson", 
      role: "Marketing Director",
      content: "The support team consistently went above and beyond. Making our sales and ensuring it feels like face-to-face conversations.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    },
    {
      name: "Mike Chen",
      role: "Product Manager", 
      content: "Chatasist helped us improve customer service efficiency and our team loved how intuitive the system is.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    },
  ];

export default function Testimonials() {
  return (
    <section id="testimonial" className=" py-16 min-h-dvh flex flex-col justify-center bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <h2 className="mb-16 text-2xl font-bold text-center">
          What users are saying about Chatassist.
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center space-x-4 mb-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">{testimonial.name}</h4>
                    <p className="text-gray-600 text-xs">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex space-x-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 text-sm leading-relaxed">{testimonial.content}</p>
              </div>
            ))}
          </div>

        {/* <div className="mt-14 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {[...Array(8)].map((_, i) => (
            <TestimonialCard
              key={i}
              name={`User ${i + 1}`}
              text="Chatasist has transformed our communication process."
            />
          ))}
        </div> */}

      </div>
    </section>
  );
}
