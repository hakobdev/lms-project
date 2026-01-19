import type React from "react";
import Bunner from "../../components/Bunner";
import Wrapper from "../../UI/Wrapper";
import TopCourses from "../../components/Top-courses";
import VoicesOfSuccess from "../../components/VoicesOfSuccess";

const Home: React.FC = () => {
  return (
    <Wrapper className="w-full">
      <Bunner />
      <TopCourses />
      <VoicesOfSuccess />
    </Wrapper>
  );
};

export default Home;
