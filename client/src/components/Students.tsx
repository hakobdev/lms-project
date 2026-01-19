import React from "react";
import Container from "../UI/Container";
import { testimonials } from "../assets/dummyAbout";
import { Star } from "lucide-react";

const Students: React.FC = () => {
  return (
    <div className="w-full bg-linear-to-b from-white to-blue-50 pt-15 pb-15">
      <Container className="text-center flex justify-center flex-col px-3.5">
        <h1 className="text-4xl font-semibold font-serif text-gray-900">
          What Our Students Say
        </h1>
        <p className="text-gray-600 text-md mt-4">
          Real stories from real learners who transformed their careers
        </p>
        <div className="w-full flex flex-col lg:flex-row justify-center gap-8 mt-18  ">
          {testimonials.map((el, id) => {
            return (
              <div
                key={id}
                className=" hover:shadow-2xl transition-all duration-200 cursor-pointer flex w-full lg:w-[370px] flex-col items-start justify-start text-start px-7 py-9 gap-3.5 bg-blue-50 border rounded-2xl border-gray-300"
              >
                <div className="flex gap-2.5">
                  {[...Array(el.rating)].map((_, id) => {
                    return (
                      <Star
                        key={id}
                        size={20}
                        className=" fill-amber-400 text-amber-400"
                      />
                    );
                  })}
                </div>
                <p className="text-gray-600">{el.text}</p>
                <div className="flex justify-center items-center gap-2">
                  <img
                    className="w-15 h-15 object-cover rounded-[50%]"
                    src={el.image}
                    alt={el.name}
                  />
                  <div className="flex flex-col">
                    <h2 className="font-semibold text-gray-900 text-lg">
                      {el.name}
                    </h2>
                    <span className="text-sm text-gray-500">{el.role}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
};

export default Students;
