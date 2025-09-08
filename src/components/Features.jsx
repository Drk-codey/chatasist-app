import React from "react";
import FeatureCard from "./UI/FeatureCard";
import FeatureIllustration from "./UI/FeatureIllustration";
import phoneMockup from "../assets/img/phone-mockup.png";
import ExperienceBox from "./UI/ExperienceBox";
import FeatureMessage from "./UI/FeatureMessage";
import AiAssistchat from "./UI/AiAssistchat";
import AnalyticsDashboard from "./UI/AnalyticsDashboard";
import VoiceSupport from "./UI/VoiceSupport";
import SetimentMonitor from "./UI/SetimentMonitor";
import { MessageSquare, NotebookText, Shield, Zap } from "lucide-react";
import { FaHourglassEnd } from "react-icons/fa6";


export default function Features() {
  return (
    <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
      {/* Seamless interaction container */}
      <div className="mt-1">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Smart chatbot solution for <br /> seamless interactions.
        </h2>
        <div className="flex flex-col item-center gap-6 md:flex-row mt-12 mx-auto">
          <div className="w-full lg:w-1/2 flex flex-col gap-8">
            <FeatureCard
              title="Customisable Bot Personality."
              text="One of the standout features of an AI chatbot is its ability to adopt a customizable personality, allowing businesses to align the bot's tone."
              icon={<NotebookText className="w-6 h-6 text-purple-600" />}
            />
            <FeatureCard
              title="Voice Interaction Capability."
              text="Voice Interaction Capability revolutionizes how users engage with AI chatbots by enabling hands-free, voice-driven conversations."
              icon={<FaHourglassEnd  className="w-6 h-5 text-purple-600" />}
              
            />
            <FeatureCard
              title="Secure Data Handling."
              text="With a strong emphasis on privacy and form compliance, the AI chatbot ensures that all user interactions are handled securely."
              icon={<Shield className="w-6 h-6 text-purple-600" />}
            />
          </div>
          {/* <FeatureIllustration featureImage={phoneMockup} /> */}
          {/* <div className="w-full lg:w-1/2 flex justify-center"> */}
          <div className="w-full lg:w-1/2 pt-9 py-1 rounded-t-3xl rounded-b-3xl overflow-hidden relative inset-0 bg-gradient-to-b from-purple-500 to-transparent">
            <AiAssistchat />
            {/* <div className="absolute inset-0 bg-gradient-to-b from-purple-500 to-transparent opacity-30"></div> */}
          </div>
        </div>
      </div>

      {/* User experince container */}
      <div className="mt-32 min-h-[600px]">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Personalized user experience <br /> and recommendations.
        </h2>
        <div className="flex flex-col item-center gap-6 md:flex-row mt-12 mx-auto">
          <ExperienceBox 
            title="Custom Workflows" 
            text="Multi-step processes like onbarding trouble shooting or product recommendations."
            boxImage={<Zap className="w-6 h-6 text-yellow-600" />}
            bgColor={"bg-yellow-200 opacity-80"}
            WorkflowTrue={true}
          />
          <ExperienceBox 
            title="Rich Media Support" 
            text="Handles text, images, videos, and document sharing to encrich user interactions." 
            boxImage={<MessageSquare className="w-6 h-6 text-green-600" />}
            bgColor={"bg-green-100"}
            MediaGridTrue={true}
          />
          <ExperienceBox 
            title="Secure Data Handling" 
            text="Ensure compliance with data protection standards like GDPR, HIPAA."
            boxImage={<Shield className="w-6 h-6 text-purple-600" />}
            bgColor={"bg-purple-200"}
            AnalyticsTrue={true}
          />
        </div>
      </div>

      {/* Advanced Analytics Container */}
      <div className="mt-32 flex flex-col-reverse items-center md:flex-row gap-8">
        {/* <FeatureIllustration featureImage={phoneMockup} /> */}
        <div className="w-full md:w-1/2 p-8 rounded-t-3xl rounded-b-3xl overflow-hidden relative inset-0 bg-gradient-to-b from-purple-500 to-transparent">
          <AnalyticsDashboard />
        </div>
        <FeatureMessage 
          title="Advanced Analytics and Insights"
          text="The Advanced Analytics & Customer insights feature provides businesses with a comprehensive view of user interactions, enabling data-driven decisions."
        />
      </div>
      
      {/* Voice Support Container */}
      <div className="mt-32 flex flex-col items-center md:flex-row gap-8">
      <FeatureMessage 
          title="Voice to text and text to voice support"
          text="AI chatbot revolutionizes the way users interact with farm the technology enabling seamless communication."
        />
        <div className="w-full md:w-1/2 p-8 rounded-t-3xl rounded-b-3xl overflow-hidden relative inset-0 bg-gradient-to-b from-green-500 to-transparent">
          <VoiceSupport />
        </div>
      </div>
      
      {/* Sentiment Analysis Container */}
      <div className="mt-32 flex flex-col items-center md:flex-row gap-8">
        <div className="w-full md:w-1/2 p-8 rounded-t-3xl rounded-b-3xl overflow-hidden relative inset-0 bg-gradient-to-b from-yellow-200 to-transparent">
          <SetimentMonitor />
        </div>
        <FeatureMessage 
          title="Sentiment Analysis"
          text="Sentiment analysis enables the AI chatbot to interpret the emotional tone behind user messages, whether text or voice."
        />
      </div>
    </section>
  );
}
