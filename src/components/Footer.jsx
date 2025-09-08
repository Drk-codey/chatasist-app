import React from "react";
import logo from "../assets/img/chat-logo.png";
import FooterColumn from "./UI/FooterColumn";
import { MessageCircle, Twitter, Linkedin, Github, Mail } from 'lucide-react';


export default function Footer() {
  return (
    <footer className="bg- bg-gray-900 text-white py-12 px-6 border-t">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between">
        <div>
          <div className="flex items-center space-x-1">
            {/* <img src={logo} alt="Chatasist Logo" className="h-8 w-8 bg-white" /> */}
            <div className="bg-white rounded-lg p-1.5">
              <MessageCircle className="w-5 h-5 text-gray-900" />
            </div>
            <span className="text-2xl font-bold">Chatassist</span>
          </div>
          <p className="mt-4 text-sm mb-6 text-gray-500">
            Chatbot as a service to revolutionize interactions.
          </p>
          <div className="flex space-x-4">
            <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
              <Twitter className="w-4 h-4" />
            </div>
            <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
              <Linkedin className="w-4 h-4" />
            </div>
            <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
              <Github className="w-4 h-4" />
            </div>
            <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
              <Mail className="w-4 h-4" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8 md:mt-0">
          <FooterColumn title="Resources" links={["Documentation", "API", "Community"]} />
          <FooterColumn title="Company" links={["About", "Careers", "Contact"]} />
          <FooterColumn title="Legal" links={["Privacy", "Terms"]} />
          <FooterColumn title="Social" links={["Twitter", "LinkedIn", "GitHub"]} />
        </div>
      </div>
      <p className="text-center text-xs text-gray-400 mt-12">
        © 2024 Chatassist. All rights reserved.
      </p>
    </footer>
  );
}
