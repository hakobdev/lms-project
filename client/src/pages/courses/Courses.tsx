import type React from "react";
import Container from "../../UI/Container";
import { Search } from "lucide-react";
import CourseItem from "../../components/CourseItem";
import { useState } from "react";
import coursersData from "../../assets/dummyData";

const Courses: React.FC = () => {
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filteredCourses = coursersData
    .filter((course) => {
      const matchesSearch = course.name
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesSearch;
    })
    .slice(0, showAll ? coursersData.length : coursersData.length - 4);

  return (
    <div className="w-full min-h-[80vh] py-8 bg-linear-to-br from-white  via-blue-50 to-blue-100">
      <Container className="flex flex-col gap-5 justify-center items-center">
        <h1 className="text-blue-600 font-serif font-extrabold text-6xl text-center">
          LEARN & GROW
        </h1>

        <p className="text-2xl text-gray-600 text-center">
          Master New Skills with Expert-Led Courses
        </p>

        {/* SEARCH DIV */}
        <div className="relative w-[60%] h-13 rounded-3xl group mt-4">
          <div
            className="absolute -inset-3 rounded-3xl 
                          opacity-10
                          blur-lg
                          transition-all duration-500
                          bg-linear-to-r from-purple-300 to-blue-300
                          group-hover:opacity-70
                          group-hover:blur-lg
                          "
          ></div>

          <div className="relative h-full bg-white rounded-3xl flex items-center px-4 border border-gray-100 hover:border-blue-300 transition-all duration-200 shadow-md">
            <Search size={20} className="text-gray-400 mr-2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search courses..."
              className="w-full h-full outline-none"
            />
          </div>
        </div>
        {/* COURSES */}
        <div className="flex justify-center items-center">
          <CourseItem courses={filteredCourses} />
        </div>
        <button
          onClick={() => setShowAll((prev) => !prev)}
          className="border text-sm border-gray-300 bg-gray-50 py-4.5 px-6 cursor-pointer hover:bg-gray-400 hover:text-white rounded-4xl"
        >
          {showAll ? "Show Less" : "Show More"}
        </button>
      </Container>
    </div>
  );
};

export default Courses;
