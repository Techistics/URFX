"use client";
import { useState } from "react";
import { X, Plus } from "lucide-react";

export default function FAQSection() {
  const faqs = [
    {
      question: "How long are these promotions valid?",
      answer:
        "Each offer has a limited window. Be sure to check the individual promo banners or our Telegram channel for the exact end date.",
    },
    {
      question: "Can I combine multiple offers?",
      answer: "No, offers cannot be combined unless explicitly stated.",
    },
    {
      question: "How will I receive the free account?",
      answer: "You will receive it via email after completing the required steps.",
    },
    {
      question: "Who can enter the trading competition?",
      answer: "Anyone with an active account is eligible to participate.",
    },
    {
      question: "When will the winners be announced?",
      answer: "Winners will be announced on our website and social channels.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-[100px] right-[-200px] w-[600px] h-[200px] bg-[#bcdd8f] opacity-40 rounded-full blur-3xl md:bottom-[160px] md:right-[-300px] md:w-[800px] md:h-[250px]" />
      </div>

      <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-center">
          Our Most Asked Questions
        </h2>
        <p className="text-center text-gray-600 mt-2 text-sm sm:text-base">
          Answers to common questions about eligibility, terms, and deadlines.
        </p>

        {/* FAQ List */}
        <div className="mt-8 space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className={`rounded-md overflow-hidden border transition-colors ${
                openIndex === index
                  ? "bg-gradient-to-r from-[#87E3ED] to-[#e0e68e] border-none"
                  : "bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200"
              }`}
            >
              <button
                className="w-full flex justify-between items-center px-4 py-3 text-left font-medium"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span
                  className={`${
                    openIndex === index
                      ? "font-semibold text-gray-900"
                      : "text-gray-800"
                  }`}
                >
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <X className="w-5 h-5 text-gray-500" />
                ) : (
                  <Plus className="w-5 h-5 text-gray-500" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-4 pb-4 text-sm text-gray-700">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Button */}
        <div className="flex justify-center mt-10">
          <button className="px-6 py-3 font-medium rounded-md bg-gradient-to-r from-[#87E3ED] to-[#e0e68e] border border-sky-200 hover:shadow-md transition">
            Got more questions?
          </button>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h2 className="font-semibold text-2xl sm:text-3xl">
            Join our Team of Experienced Traders
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-700">
            Traders can take their trading to the next level by refining their
            skills and strategies, setting themselves up for success in the
            competitive financial markets. By doing so, they can embark on their
            journey to become funded prop traders, unlocking new opportunities
            and challenges that come with professional trading careers.
          </p>
        </div>

        <div className="flex justify-center mt-8">
          <button className="px-6 py-3 font-semibold rounded-md bg-gradient-to-r from-[#87E3ED] to-[#e0e68e] border border-sky-200 hover:shadow-md transition">
            Start Challenge
          </button>
        </div>
      </div>
    </section>
  );
}
