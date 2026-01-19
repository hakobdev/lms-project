import type React from "react";
import aboutBunnerImage from "../assets/AboutBannerImage.png";
import { Star } from "lucide-react";
import LoopCounts from "./LoopNumbers";

const AboutBunner: React.FC = () => {
  return (
    <div
      style={{ backgroundImage: `url(${aboutBunnerImage})` }}
      className="relative bg-cover bg-center h-[90vh] opacity-80 flex flex-col justify-center items-center"
    >
      <div className="absolute inset-0  bg-linear-to-b from-black/90 via-transparent to-black/90"></div>

      <div className="font-sans font-medium backdrop-blur-sm border-[0.1px] border-gray-400 bg-white/20 relative flex shadow-md gap-2 rounded-3xl  justify-center items-center px-4 py-3 ">
        <Star size={15} className="fill-white text-white text-md" />
        <span className="text-white text-md">
          Trusted by 50,000+ students worldwide
        </span>
      </div>
      <h1 className="text-center font-sans mt-7 font-semibold text-6xl md:text-9xl text-white position relative px-1">
        About LearnHub
      </h1>
      <p className="text-xl font-semibold text-white mt-7 text-center">
        Empowering millions to achieve dreams throughaccessible education
      </p>
      <LoopCounts />
    </div>
  );
};

export default AboutBunner;
