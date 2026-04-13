import React from "react";
import ImgCard from "./ImgCard";

const Section2 = () => {
  return (
    <div className="max-w-480 w-full h-full  bg-[#FCF9F7] px-8 py-24">
      <div className="flex flex-wrap items-center justify-center gap-20">
        <ImgCard image={'/images/cardimg1.png'} text={'Wireless Audio'} />
        <ImgCard image={'/images/cardimg2.png'} text={'Smart Living'} />
        <ImgCard image={'/images/cardimg3.png'} text={'Pro Gear'} />
      </div>
    </div>
  );
};

export default Section2;
