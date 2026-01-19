import type React from "react";
import Container from "../UI/Container";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import type { MissionVisionValuesType } from "../assets/dummyAbout";
import { BadgeCheck } from "lucide-react";

const AboutSection: React.FC<{
  missionVisionValue: MissionVisionValuesType;
}> = ({ missionVisionValue }) => {
  return (
    <div className={`${missionVisionValue.bgColor} py-15`}>
      <Container
        className={`flex flex-col md:flex-row justify-center w-full px-4.5 ${
          missionVisionValue.type === "vision"
            ? "flex-col md:flex-row lg:flex-row-reverse"
            : ""
        }`}
      >
        <div className="w-full m-w-[50%] p-4 flex justify-center items-center">
          <DotLottieReact
            className="w-[80%]"
            src={missionVisionValue.dotLottie}
            loop
            autoplay
          />
        </div>
        <div className="m-w-[50%] flex flex-col gap-4.5 justify-center items-center md:items-start">
          <div className="w-fit  text-md font-medium  justify-center items-center  flex gap-2.5 bg-white px-2.5 py-1.5 rounded-3xl  text-gray-900">
            {<missionVisionValue.icon size={19} />}
            <h2>{missionVisionValue.subtitle}</h2>
          </div>
          <h1 className="text-5xl font-semibold font-serif text-gray-900">
            {missionVisionValue.title}
          </h1>
          <p className="text-gray-600 text-center md:text-start ">
            {missionVisionValue.description}
          </p>
          <ul className="flex flex-col gap-2 justify-center  text-gray-900">
            {missionVisionValue.features.map((el) => {
              return (
                <li key={el} className="flex gap-3.5">
                  <BadgeCheck
                    size={30}
                    className={`bg-linear-to-r rounded-2xl text-white ${missionVisionValue.color} p-1`}
                  />
                  <span>{el}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </div>
  );
};
export default AboutSection;
