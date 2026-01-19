import type React from "react";
import videoBunner from "../assets/BannerVideo.mp4";
import { X } from "lucide-react";

type DemoVideoType = {
  setBunnerStatus: (val: boolean) => void;
};

const DemoVideo: React.FC<DemoVideoType> = ({ setBunnerStatus }) => {
  return (
    <div
      onClick={() => setBunnerStatus(false)}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-10"
    >
      <div onClick={(e) => e.stopPropagation()} className="relative">
        <video
          className="w-[500px] rounded-lg shadow-lg relative"
          src={videoBunner}
          autoPlay
          muted
          loop
          controls
        />
        <X
          onClick={() => setBunnerStatus(false)}
          className="absolute right-3 top-3 bg-white rounded-[50%] cursor-pointer hover:scale-[1.2] transition-all p-0.5"
          size={20}
        />
      </div>
    </div>
  );
};

export default DemoVideo;
