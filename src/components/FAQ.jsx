import React from "react";

export default function FAQ() {
  const questions = [
    "What is an AI chatbot SaaS?",
    "Is it difficult to set up a chatbot?",
    "What is the core use of an AI chatbot SaaS?",
    "How scalable is the chatbot?",
    "Is the chatbot available 24/7?",
  ];

  return (
    <section id="contact" className="py-36 min-h px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 md:gap-20 w-full">
        <div className="md:w-1/2 pb-10 md:pb-0">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center md:text-start">Frequently Asked <br /> Questions</h2>
          <p className="pt-4 text-center md:text-start">ChatAssist is designed to address common inquiries <br className="" /> and effectively ensuring a seamless user</p>
        </div>
        <div className="md:w-1/2 h-full space-y-4">
          {questions.map((q, i) => (
            <details key={i} className="bg-white p-5 rounded-lg shadow open:bg-gray-50">
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-2 text-sm text-gray-600">
                This is a sample answer to the question: {q}.
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
