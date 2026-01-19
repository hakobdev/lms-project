import type React from "react";
import Container from "../UI/Container";
import { Sparkle } from "lucide-react";
import { CircleCheckBig } from "lucide-react";
import Button from "../UI/Button";
import bannerImage from "../assets/Bannerimage.jpg";
import { useState } from "react";
import DemoVideo from "../components/DemoVideo";

const Bunner: React.FC = () => {
  const [bunnerStatus, setBunnerStatus] = useState(false);

  return (
    <div className="w-full bg-linear-to-r from-gray-100 to-white pt-7 pb-7 px-5">
      <Container className="flex items-center justify-center lg:justify-between  p-6 bg-white rounded-xl shadow-md">
        {/* LEFT SIDE */}
        <div className="flex flex-col items-center lg:items-start w-full md:w-[70%] lg:w-[45%] gap-7 cursor-default pt-4 pb-4 pl-10">
          <div className="inline-flex items-center gap-1.5 bg-blue-100 p-1.5 w-fit rounded-2xl shadow">
            <Sparkle size={14} className=" text-blue-900" />
            <p className="text-[13px]  text-blue-900 font-dancing">
              New Features Available
            </p>
          </div>

          <h2 className="text-center lg:text-start tracking-[1px] leading-15 text-5xl uppercase font-dancing bg-linear-to-r from-pink-400 to-violet-900 bg-clip-text text-transparent ">
            Build Amazing Digital Products
          </h2>
          <p className=" font-dancing text-xl font-bold text-gray-700">
            Create beautiful, responsive web applications with our powerful
            tools and components. Start Building your next project today.
          </p>

          <div className="flex items-center gap-40 font-semibold text-[14px] font-dancing text-gray-700">
            <div className="flex flex-col gap-3.5 *:flex *:gap-2 *:items-center">
              <span>
                <CircleCheckBig size={14} className="text-green-500" />
                Easy to use
              </span>
              <span>
                <CircleCheckBig size={14} className="text-violet-500" />
                24/7 Support
              </span>
            </div>
            <div className="flex flex-col gap-3.5 *:flex *:gap-2 *:items-center">
              <span>
                <CircleCheckBig size={14} className="text-blue-500" />
                Fast & Secure
              </span>
              <span>
                <CircleCheckBig size={14} className="text-pink-500" />
                Free Updates
              </span>
            </div>
          </div>

          <div className="flex gap-4 *:cursor-pointer *:hover:scale-[1.1] *:transition-all *:duration-300">
            <Button className=" bg-linear-to-r shadow-md from-blue-600 to-violet-400 text-white font-dancing px-6 py-2.5 rounded-xl">
              Get started
            </Button>
            <Button
              onClick={() => setBunnerStatus(true)}
              className="bg-gray-50 border text-gray-600 border-gray-200 shadow-md font-dancing px-6 py-2.5 rounded-xl"
            >
              View Demo
            </Button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden lg:flex w-[45%]  justify-center items-center z-0">
          <img
            className="w-[400px] rounded-xl animate-slowPumpMoveLR"
            src={bannerImage}
            alt="banner_image"
          />
        </div>
      </Container>

      {bunnerStatus && <DemoVideo setBunnerStatus={setBunnerStatus} />}
    </div>
  );
};

export default Bunner;
