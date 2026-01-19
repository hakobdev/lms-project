import type React from "react";
import { Routes, Route } from "react-router-dom";
import About from "../pages/about/About";
import Faculty from "../pages/faculty/Faculty";
import Courses from "../pages/courses/Courses";
import Home from "../pages/home/Home";
import Contact from "../pages/contact/Contact";
import App from "../app/App";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="faculty" element={<Faculty />} />
        <Route path="courses" element={<Courses />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
