import React from "react";
import Image from "next/image";

const Thunder = () => {
  return (
    <div className="px-4 sm:px-8 md:px-16 lg:px-24 pt-10 sm:pt-16">
      {/* Gradient Border Wrapper */}
      <div className="bg-gradient-to-r from-[#3bcfca] to-[#bed551] p-[2px] rounded-md">
        {/* Inner White Box */}
        <div className="bg-white rounded-md p-4 sm:p-6 pb-0 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Right Content (shown first on mobile, left on desktop) */}
          <div className="order-1 md:order-none text-center md:text-left">
            {/* Red Tag */}
            <span className="inline-block bg-red-500 text-white text-xs font-bold px-3 py-1 shadow-md">
              FLASH SALE · 70% OFF
            </span>

            {/* Heading */}
            <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug">
              Unlock 70% Off All
              <br className="hidden sm:block" />
              Instant Funding Accounts
            </h2>

            {/* Description */}
            <p className="mt-3 text-gray-700 text-sm sm:text-base leading-relaxed">
              For a short time only, enjoy massive savings on all instant
              funding programs. This is your moment to fund more, risk less, and
              trade smarter.
            </p>

            {/* Buttons & Timer */}
            <div className="mt-5 flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-3">
              {/* Grab Offer Button */}
              <button className="px-4 py-2 bg-[#B6C2AA] text-black font-semibold shadow hover:bg-gradient-to-r hover:from-green-300 hover:to-blue-300">
                Browse Accounts
              </button>

              {/* Time Running Out Text */}
              <span className="text-red-500">Time Running Out</span>

              {/* Countdown */}
              <div className="flex items-center">
                {[
                  { value: "6", label: "Days" },
                  { value: "12", label: "Hrs" },
                  { value: "03", label: "Mins" },
                ].map((time) => (
                  <div
                    key={time.label}
                    className="bg-black text-white px-3 py-2 text-center shadow"
                  >
                    <div className="text-lg font-bold">{time.value}</div>
                    <div className="text-xs">{time.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Left Image/Graphic (moved below text on mobile) */}
          <Image
            src="/thunder.png"
            alt="2x"
            width={460}
            height={378}
            className="order-2 md:order-none pb-6 sm:pb-12 mx-auto md:mx-0"
          />
        </div>
      </div>
    </div>
  );
};

export default Thunder;
