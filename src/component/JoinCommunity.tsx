import React from "react";
import Image from "next/image";

const JoinCommunity = () => {
  return (
    <div>
      <div className="w-full h-[2px] bg-gradient-to-r from-[#87E3ED] to-[#e0e68e] mb-20"></div>

      <div className="relative w-full h-[200px]  flex items-center justify-start p-6 px-20 pt-10">
          <div className="max-w-md text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl sm:font-bold text-black  ">
            We&apos;re bringing the best and brightest traders together.
          </h2>
          <div className="flex justify-center md:justify-start mt-4">
            <button className="px-6 py-3 font-semibold rounded-md bg-gradient-to-r from-[#87E3ED] to-[#e0e68e] border border-sky-200 hover:shadow-md transition">
              Join Community
            </button>
          </div>
        </div>
        <div className="pl-40 hidden md:flex w-full md:w-auto justify-end">
          <Image src="/discord.png" alt="Discord" width={620} height={20} />
        </div>
      </div>
    </div>
  );
};

export default JoinCommunity;
