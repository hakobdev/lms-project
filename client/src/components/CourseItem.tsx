import type React from "react";
import Container from "../UI/Container";
import { User } from "lucide-react";
import RatingStars from "./RatingStars";

type CourseItemPropsType = {
  courses: any[];
};

const CourseItem: React.FC<CourseItemPropsType> = ({ courses }) => {
  return (
    <Container className="flex px-3 py-15 flex-wrap justify-center items-center gap-10">
      {courses.map((el) => {
        return (
          <div
            key={el.id}
            className="hover:-translate-y-2 duration-300 transition-all bg-white w-[300px] cursor-pointer shadow-2xl lg:w-[262px] rounded-3xl overflow-hidden flex flex-col gap-5"
          >
            {/* FIRST DIV */}
            <div>
              <img src={el.image} alt={`${el.image}_image`} />
            </div>

            {/* SECOND DIV */}
            <div className="p-5 flex flex-col gap-2.5">
              <h2 className="text-lg font-semibold text-gray-900">
                {el.category}
              </h2>
              <div className="flex items-center justify-start gap-1">
                <User size={18} className="text-blue-500" />
                <span className="text-sm text-gray-500">{el.name}</span>
              </div>
              <RatingStars val={0} />
              <div>
                {el.isFree ? (
                  <span className="text-3xl text-green-600">Free</span>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-3xl text-green-600">
                      {el.price?.sale}
                    </span>
                    <span className="line-through text-xl text-gray-500">
                      {el.price?.original}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </Container>
  );
};
export default CourseItem;
