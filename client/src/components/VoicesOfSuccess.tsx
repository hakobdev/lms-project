import type React from "react";
import Container from "../UI/Container";
import StudentTestimonials from "./StudentTestimonials";

const VoicesOfSuccess: React.FC = () => {
  return (
    <div className="w-full pb-10 bg-gray-50 px-5.5">
      <Container className="flex flex-col items-center justify-center pt-10 gap-6.5">
        <div className="flex gap-2 justify-center items-center border border-gray-300 px-3 py-1.5 rounded-2xl bg-gray-50">
          <span className="w-1.5 h-1.5 bg-violet-400 rounded-[50%]"></span>
          <span className="text-violet-300">Student Testimonials</span>
        </div>
        <h2 className="text-5xl font-semibold bg-linear-to-r from-blue-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">
          Voices of Success
        </h2>
        <p className="text-gray-400 text-center">
          Discover how our learns transformed their careers with hands-on
          projects and <br /> export mentorship.
        </p>
        <StudentTestimonials />
      </Container>
    </div>
  );
};

export default VoicesOfSuccess;
