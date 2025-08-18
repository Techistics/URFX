import React from "react";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="relative overflow-hidden pt-20 md:pt-28"> {/* Add top padding for navbar */}
      {/* Background Blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-[-80px] left-[50%] transform -translate-x-1/2 w-[80vw] max-w-[800px] h-[350px] bg-[#bcdd8f] opacity-90 rounded-full blur-3xl" />
        <div className="absolute bottom-[-80px] right-[10%] w-[50vw] max-w-[400px] h-[350px] bg-[#B1E0B6] opacity-60 rounded-full blur-2xl" />
      </div>

      {/* Offer Button */}
      <div className="flex items-center justify-center pt-10 px-4">
        <Link
          href="/register"
          className="px-4 py-1.5 rounded text-xs md:text-sm font-semibold 
          bg-gradient-to-r from-[#3bcfca] to-[#bed551] transition"
        >
          LIMITED TIME OFFERS
        </Link>
      </div>

      {/* Heading + Description */}
      <div className="text-center max-w-3xl mx-auto px-4 pt-8 pb-6">
        <h1 className="text-2xl md:text-5xl font-bold leading-snug">
          Unleash the Power of <br /> URFX Deals
        </h1>
        <p className="mt-6 text-sm md:text-base text-gray-700 leading-relaxed">
          Take advantage of exclusive trading promos designed to accelerate your
          funding journey. From free accounts to massive discounts and
          competitions—there’s something for every trader.
        </p>
      </div>

      {/* Stats Section */}
      <div className="w-full pb-12">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-4 md:px-6 text-center">
          {/* Stat 1 */}
          <div>
            <h2 className="text-xl md:text-3xl font-bold">105M+</h2>
            <p className="text-gray-600 text-xs md:text-sm mt-1">
              Total Trades Executed
            </p>
          </div>

          {/* Stat 2 */}
          <div>
            <h2 className="text-xl md:text-3xl font-bold">90% Success</h2>
            <p className="text-gray-600 text-xs md:text-sm mt-1">
              Traders Pass Challenges
            </p>
          </div>

          {/* Stat 3 */}
          <div>
            <h2 className="text-xl md:text-3xl font-bold">$1,246.22</h2>
            <p className="text-gray-600 text-xs md:text-sm mt-1">
              Average Profit
            </p>
          </div>

          {/* Stat 4 */}
          <div>
            <h2 className="text-xl md:text-3xl font-bold">60%</h2>
            <p className="text-gray-600 text-xs md:text-sm mt-1">
              Traders achieve 50%+ profit
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
