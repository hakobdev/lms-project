import type React from "react";
import { teamMembers } from "../assets/dummyAbout";
import Container from "../UI/Container";

const LeaderShip: React.FC = () => {
  return (
    <div className="w-full bg-linear-to-b from-blue-50 to-blue-100 pt-15 pb-15">
      {/* First DIV */}
      <Container className="text-center flex justify-center flex-col">
        <h1 className="text-4xl font-semibold font-serif text-gray-900">
          Meet Our Leadership
        </h1>
        <p className="text-gray-600 text-md mt-4">
          Passionate educators, innovators, and visionaries dedicated to your
          success
        </p>
        {/* SECOND DIV */}
        <div className="flex flex-wrap items-center justify-center mt-15 gap-3.5">
          {teamMembers.map((el) => {
            return (
              <div
                key={el.name}
                className="flex w-[250px] h-[300px] gap-2 flex-col justify-start items-center cursor-pointer"
              >
                <img
                  className="w-[150px] h-[150px] object-cover rounded-[50%]"
                  src={el.image}
                  alt="leaders_image"
                />
                <h2 className="text-2xl font-semibold text-gray-900">
                  {el.name}
                </h2>
                <p className="font-serif text-sm font-semibold italic text-blue-500">
                  {el.role}
                </p>
                <p className="font-serif text-gray-700 text-sm">{el.bio}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
};

export default LeaderShip;
