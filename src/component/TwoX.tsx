import React from 'react'
import Image from 'next/image'

const TwoX = () => {
  return (
    <div className="px-4 sm:px-8 md:px-16 lg:px-24 pt-10 sm:pt-16">
      {/* Gradient Border Wrapper */}
      <div className="bg-gradient-to-r from-[#3bcfca] to-[#bed551] p-[2px] rounded-md">
        {/* Inner White Box */}
        <div className="bg-white rounded-md p-4 sm:p-6 pb-0 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          
          {/* Left Content (first on mobile, left on desktop) */}
          <div className="order-1 md:order-none text-center md:text-left">
            {/* Red Tag */}
            <span className="inline-block bg-red-500 text-white text-xs font-bold px-3 py-1 rounded shadow-md">
              LIMITED TIME · BUY 1 GET 1
            </span>

            {/* Heading */}
            <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug">
              Buy a $50K Account – Get Another Absolutely Free
            </h2>

            {/* Description */}
            <p className="mt-3 text-gray-700 text-sm sm:text-base leading-relaxed">
              Double your trading power at no extra cost. For a limited time,
              purchase any $50K funded account and receive a second one free —
              automatically added to your dashboard.
            </p>

            {/* Buttons & Timer */}
            <div className="mt-5 flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-3">
              {/* Grab Offer Button */}
              <button className="px-4 py-2 bg-[#B6C2AA] cursor-pointer text-black font-medium rounded shadow hover:from-green-300 hover:to-blue-300">
                Grab the Offer Now
              </button>

              {/* Time Running Out Text */}
              <span className="text-red-500 font-semibold">Time Running Out</span>

              {/* Countdown */}
              <div className="flex items-center">
                {[
                  { value: "4", label: "Days" },
                  { value: "8", label: "Hrs" },
                  { value: "54", label: "Mins" },
                ].map((time, idx) => (
                  <div
                    key={idx}
                    className="bg-black text-white px-3 py-2 text-center shadow"
                  >
                    <div className="text-lg font-bold">{time.value}</div>
                    <div className="text-xs">{time.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Image/Graphic (below text on mobile) */}
          <Image
            src="/2x.png"
            alt="2x"
            width={460}
            height={378}
            className="order-2 md:order-none mx-auto md:mx-0"
          />
        </div>
      </div>
    </div>
  )
}

export default TwoX
