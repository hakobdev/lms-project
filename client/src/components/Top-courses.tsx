import type React from "react";
import Container from "../UI/Container";
import { Star, User } from "lucide-react";
import coursesData from "../assets/dummyHdata";
import RatingStars from "./RatingStars";
import { Link } from "react-router-dom";

const TopCourses: React.FC = () => {
  return (
    <div className="w-full bg-linear-to-b from-blue-50 to-pink-50  px-5">
      <Container className="flex flex-col items-center justify-center gap-9 pb-10">
        {/* FIRST DIV */}
        <div className=" pt-10  flex justify-center items-center gap-2">
          <Star className="text-violet-400 rotate-10" />
          <h2 className="font-serif text-3xl font-semibold bg-linear-to-r from-violet-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">
            Explore Top Courses
          </h2>
          <Star className="text-violet-400 rotate-10" />
        </div>
        {/* SECOND DIV */}
        <div className="flex justify-center items-center flex-wrap gap-5 pb-5">
          {coursesData.map((course) => {
            return (
              <div
                key={course.id}
                className="opacity-90 hover:opacity-100 hover:scale-[1.02] transition-all duration-100 flex w-[250px] flex-col font-serif font-semibold rounded-2xl overflow-hidden shadow-sm cursor-pointer"
              >
                <img className="" src={course.image} alt="img" />
                <div className="bg-white p-3.5 shadow-md flex flex-col gap-1.5 ">
                  <h2 className="text-[14px] text-violet-600">{course.name}</h2>
                  <div className="flex items-center text-[15px] gap-1.5">
                    <User size={15} className="text-pink-300" />
                    <span className="text-pink-400 text-[13px]">
                      {course.teacher}
                    </span>
                  </div>
                  <RatingStars val={course.rating} />
                  {course.isFree ? (
                    <span className="text-[15px] text-green-700">Free</span>
                  ) : (
                    <div className="flex gap-2 font-semibold text-[15px] font-mono">
                      <span className="text-green-800">
                        €{course.price?.sale}
                      </span>
                      <span className="text-green-600 line-through">
                        €{course.price?.original}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {/* THIRD DIV */}
        <Link
          className=" bg-linear-to-r from-violet-400 to-pink-400 px-5 py-4 rounded-2xl text-[12px] font-mono font-semibold text-white hover:bg-black hover:scale-[1.03] transition-all duration-200 shadow-xl"
          to="/courses"
        >
          Discover Courses &rarr;
        </Link>
      </Container>
    </div>
  );
};

export default TopCourses;
