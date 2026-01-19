import type React from "react";
import CountUp from "react-countup";

const LoopCounts: React.FC = () => {
  return (
    <div className="relative mt-10 flex gap-5 flex-wrap justify-center px-0.5">
      {[
        { val: 50000, sec: "+" },
        { val: 2500, sec: "+" },
        { val: 95, sec: "%" },
        { val: 150, sec: "+" },
      ].map((el, id) => {
        return (
          <div
            key={id}
            className="w-[130px] h-[70px] backdrop-blur-sm border-[0.1px] border-gray-400 bg-white/20 flex flex-col justify-center items-center text-white font-bold rounded-xl"
          >
            <div>
              <CountUp
                className="text-2xl"
                start={0}
                end={el.val}
                duration={4}
              />
              <span>{el.sec}</span>
            </div>
            <span className="text-[12px] font-mono">Countries</span>
          </div>
        );
      })}
    </div>
  );
};

export default LoopCounts;
