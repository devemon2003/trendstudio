import React from "react";

const Section5 = () => {
  return (
    <div className="relative bg-[url('/images/bannar.png')] h-150 bg-cover bg-no-repeat w-full">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative h-full flex items-center justify-start z-20 md:px-20 xl:px-40 px-10 ">
        <div className="flex flex-col items-start md:gap-8 gap-5">
          <h1 className="text-[#725C00] md:text-[12px] font-bold leading-4 tracking-[4.8px]">
            Work Reimagined
          </h1>
          <h1 className="text-white md:text-[60px] text-[40px] font-bold md:font-black md:leading-15 md:tracking-[-3px]">
            Refined <br /> Productivity.
          </h1>
          <button className="bg-white md:py-5 md:px-12 py-2.5 px-6 cursor-pointer text-black font-inter font-bold text-[14px] leading-5 tracking-[4.2px] transition-all duration-300 hover:bg-black hover:text-white">View Editorial</button>
        </div>
      </div>
    </div>
  );
};

export default Section5;
