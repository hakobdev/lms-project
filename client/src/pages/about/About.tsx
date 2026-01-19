import type React from "react";
import AboutBunner from "../../components/AboutBunner";
import AboutSection from "../../components/AboutSection";
import missionVisionValues from "../../assets/dummyAbout";
import CoreValues from "../../components/CoreValues";
import LeaderShip from "../../components/LeaderShip";
import Students from "../../components/Students";
import Transform from "../../components/Transform";

const About: React.FC = () => {
  return (
    <div>
      <AboutBunner />
      {missionVisionValues.missionVisionValues.map((el) => {
        return <AboutSection key={el.title} missionVisionValue={el} />;
      })}
      <CoreValues />
      <LeaderShip />
      <Students />
      <Transform />
    </div>
  );
};

export default About;
