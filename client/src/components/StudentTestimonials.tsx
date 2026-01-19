import type React from "react";
import testimonials from "../assets/dummyTestimonial";
import { MessageSquareQuote } from "lucide-react";
import RatingStars from "./RatingStars";
import { BadgeCheck } from "lucide-react";
import { CalendarDays } from "lucide-react";

const StudentTestimonials: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row w-[70%] md:w-[50%] lg:w-full justify-center gap-7">
      {testimonials.map((el, id) => {
        return (
          <div
            key={id}
            className="bg-white shadow-md px-5 py-3 rounded-xl flex flex-col gap-4.5 cursor-pointer hover:scale-[1.02] duration-200 transition-all"
          >
            {/* FIRST DIV */}
            <div className="flex justify-between items-end ">
              <div className="flex h-7 bg-violet-200 text-violet-700 items-center gap-1.5 px-3 rounded-xl">
                <span className="w-1.5 h-1.5 bg-violet-700 rounded-[50%] font-medium"></span>
                <span className="text-sm">{el.course}</span>
              </div>
              <MessageSquareQuote
                className={`text-gray-300 right-0 top-0 ${
                  id === 1 ? "rotate-6" : ""
                }`}
                size={45}
              />
            </div>
            {/* SECOND DIV */}
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex gap-1.5">
                <img
                  className="w-[60px] h-[60px] object-cover rounded-sm"
                  src={el.avatar}
                  alt="image"
                />
                <div className="flex flex-col">
                  <span className="font-medium text-[14px]">{el.name}</span>
                  <span className="text-[12px] text-violet-400">{el.role}</span>
                </div>
              </div>

              <RatingStars val={el.rating} />
            </div>
            {/* THIRD DIV */}
            <div className="pr-10">
              <p className="text-[14px] text-gray-500">{el.message}</p>
            </div>
            {/* FOURTH DIV */}
            <div className="flex justify-between text-[14px] items-center *:gap-1.5 border-t border-gray-200 pt-3.5 pb-1">
              <div className="flex items-center">
                <BadgeCheck size={14} className="text-green-400" />
                <span className="text-gray-500">Verified student</span>
              </div>
              <div className="flex items-center">
                <CalendarDays size={14} className="text-violet-400" />
                <span className="text-gray-500">2025</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StudentTestimonials;
