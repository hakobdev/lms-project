import type React from "react";
import { ShieldUser } from "lucide-react";
import Container from "../UI/Container";
import { values } from "../assets/dummyAbout";

const CoreValues: React.FC = () => {
  return (
    <div className="w-full bg-linear-to-r from-gray-100 to-white pt-15 pb-25 px-5">
      <Container className="flex flex-col gap-7 justify-center items-center">
        {/* FIRST DIV */}
        <div className="flex justify-center items-center gap-1.5 bg-white shadow-xl  px-5 py-2 rounded-3xl">
          <ShieldUser size={20} className="text-blue-500" />
          <span className="text-gray-900 font-medium">
            Our Guiding Principles
          </span>
        </div>
        {/* SECOND DIV */}
        <div className="text-center flex flex-col gap-3.5">
          <h1 className="text-5xl font-semibold font-serif text-gray-900">
            Core Values That Define Us
          </h1>
          <p className="text-gray-600 text-xl">
            The foundation of everything we do at LearnHub
          </p>
        </div>

        {/* CARDS */}
        <div className="w-full pt-10 flex-wrap gap-8 justify-center flex items-center">
          {values.map((el, id) => {
            return (
              <div
                key={id}
                className={`cursor-pointer relative bg-linear-to-r ${el.color} w-[270px] h-85   py-8 flex flex-col items-start rounded-2xl shadow-2xl 
                  hover:-translate-y-2 transition-all duration-300 overflow-hidden group`}
              >
                {/* DIV FOR HOVER */}
                <div
                  className={`absolute inset-0 bg-linear-to-r ${el.colorDot} opacity-0 hover:opacity-15 transition-all duration-300`}
                ></div>

                {/* BOTTOM DIV */}
                <div
                  className={`absolute h-1.5 w-0 group-hover:w-full transition-all duration-500 bottom-0 bg-linear-to-r ${el.colorDot}`}
                ></div>

                <h2 className="text-gray-900 text-xl font-medium px-10">
                  {el.title}
                </h2>
                <p className="text-gray-700 mt-3  px-10">{el.description}</p>
                <ul className="mt-4 flex flex-col gap-3 px-10">
                  {el.features.map((text, id) => {
                    return (
                      <li key={id} className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full bg-linear-to-r ${el.colorDot}`}
                        ></div>
                        <span>{text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
};

export default CoreValues;
