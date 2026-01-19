import React from "react";
import Container from "../UI/Container";
import { MessageCircleCode } from "lucide-react";

const Transform: React.FC = () => {
  return (
    <div className="w-full relative bg-linear-to-r from-blue-200 via-purple-500 to-blue-200 pt-17 pb-17 overflow-hidden">
      <div className="absolute w-[200px] h-[200px] bg-amber-50 rounded-[50%] opacity-40 -left-20 -top-20"></div>
      <div className="absolute w-[280px] h-[280px] bg-amber-50 rounded-[50%] opacity-40 right-[-120px] bottom-[-120px]"></div>
      <Container className="flex justify-center items-center flex-col px-3.5">
        <div className="w-full sm:w-[65%] text-center flex flex-col justify-center items-center gap-5">
          <h1 className="text-5xl font-semibold font-serif text-white  text-center">
            Ready to Transform Your Future?
          </h1>
          <p className="w-full sm:w-[70%] text-md text-blue-100">
            Join millions of learners who have transformed their lives with
            LearnHub. Start your journey today with a 7-day free trial.
          </p>
          <div className="hover:bg-purple-400 transition-all duration-100 group cursor-pointer border-2 border-white px-10 py-3.5 mt-3 rounded-2xl flex justify-center items-center gap-2">
            <MessageCircleCode
              size={18}
              className="text-white group-hover:scale-[1.1] transition-all duration-100"
            />
            <span className="text-white font-semibold ">Talk to Advisor</span>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Transform;
