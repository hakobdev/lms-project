import type React from "react";
import Container from "../../UI/Container";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { HandHelping } from "lucide-react";
import { Phone } from "lucide-react";
import { MapPin } from "lucide-react";
import { Mail } from "lucide-react";
import { BookOpen } from "lucide-react";
import { BookMarked } from "lucide-react";
import { Contact } from "lucide-react";
import { Users } from "lucide-react";
import { CircleQuestionMark } from "lucide-react";
import { Shield } from "lucide-react";
import { FileText } from "lucide-react";
import { Twitter } from "lucide-react";
import { Instagram } from "lucide-react";
import { Linkedin } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-50 py-10">
      <Container className="flex gap-8.5 flex-col lg:flex-row justify-between px-4 items-start pb-10">
        <div className=" w-[90%] lg:w-[70%] flex  gap-10 md:gap-0 flex-col  md:flex-row items-start md:items-center justify-between">
          {/* FIRST DIV */}
          <div className="w-full md:w-[35%]  flex flex-col gap-2 ">
            <Link className="flex items-center gap-2 cursor-pointer" to="/">
              <img src="/logo.png" alt="Logo" className="w-15 h-15" />
              <span className="tracking-[2px] text-3xl font-bold  bg-linear-to-r from-blue-400 to-blue-900 bg-clip-text text-transparent">
                SkillForge
              </span>
            </Link>
            <p className="text-gray-500 text-sm ">
              Transform your learning journery with interactive courses and
              cutting-adge educational technology designed for modern learners.
            </p>
          </div>
          {/* SECOND DIV */}
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-1.5">
              <ArrowRight className="text-gray-700" size={20} />
              <span className="text-gray-700 text-md font-medium">
                Quick Links
              </span>
            </div>
            <ul className="flex flex-col gap-5 *:flex *:items-center *:gap-1.5 text-sm *:cursor-pointer">
              <li>
                <BookOpen size={18} className="text-blue-400" />
                <Link to="/courses" className="text-gray-500 hover:text-black">
                  Courses
                </Link>
              </li>
              <li>
                <Users size={18} className="text-blue-400" />
                <Link to="/about" className="text-gray-500 hover:text-black">
                  About Us
                </Link>
              </li>
              <li>
                <BookMarked size={18} className="text-blue-400" />
                <Link to="/faculty" className="text-gray-500 hover:text-black">
                  Faculty
                </Link>
              </li>
              <li>
                <Contact size={18} className="text-blue-400" />
                <Link to="/contact" className="text-gray-500 hover:text-black">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          {/* THIRD DIV */}
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-1.5">
              <HandHelping className="text-gray-700" size={20} />
              <span className="text-gray-700 text-md font-medium">Support</span>
            </div>
            <ul className="flex flex-col gap-5 *:flex *:items-center *:gap-1.5 text-sm *:cursor-pointer">
              <li>
                <CircleQuestionMark size={18} className="text-violet-400" />
                <Link
                  className="text-gray-500 hover:text-black"
                  to="/help-center "
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Shield size={18} className="text-violet-400" />
                <Link
                  className="text-gray-500 hover:text-black"
                  to="/privacy-policy"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <FileText size={18} className="text-violet-400" />
                <Link
                  className="text-gray-500 hover:text-black"
                  to="/term-of-service"
                >
                  Term Of Service
                </Link>
              </li>
              <li>
                <CircleQuestionMark size={18} className="text-violet-400" />
                <Link className="text-gray-500 hover:text-black" to="/faqs">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* FOURTH DIV */}
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-1.5">
            <Phone size={20} />
            <span className="text-gray-700 text-md font-medium">
              Contact Us
            </span>
          </div>
          <ul className="flex flex-col gap-5 *:flex *:items-center *:gap-1.5 text-sm *:cursor-pointer">
            <li>
              <Link to="/location" className="flex gap-4">
                <MapPin
                  size={45}
                  className="bg-blue-200 p-3.5 rounded-md shadow-xl text-blue-500 border border-white"
                />
                <div className="flex flex-col">
                  <span className="text-gray-700 text-md font-medium">
                    0099 Yerevan, Parseghov 40/3
                  </span>
                  <span className="text-sm text-gray-500">Armenia</span>
                </div>
              </Link>
            </li>
            <li>
              <Link to="/phone" className="flex gap-4">
                <Phone
                  size={45}
                  className="bg-pink-100 p-3.5 rounded-md shadow-xl text-pink-600 border border-white"
                />
                <div className="flex flex-col">
                  <span className="text-gray-700 text-md font-medium">
                    +374 55351022
                  </span>
                  <span className="text-sm text-gray-500">
                    Mon-Fri, 9AM-6AM
                  </span>
                </div>
              </Link>
            </li>
            <li>
              <Link to="/mail" className="flex gap-4 items-center">
                <Mail
                  size={45}
                  className="bg-green-100 p-3.5 rounded-md shadow-xl text-green-700 border border-white"
                />
                <span className="text-gray-700 text-md font-medium">
                  hhakobyan.dev@gmail.com
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </Container>
      <div className="  px-15 pt-10 border-t border-gray-200 ">
        <Container className="flex-col sm:flex-row gap-5.5 sm:gap-0 flex justify-between items-center">
          <div className="flex  gap-2">
            <a href="/twitter.com">
              <Twitter
                size={55}
                className="hover:scale-[1.03] transition-all duration-300 p-3 hover:bg-blue-200 bg-blue-100 border border-white shadow-md rounded-xl text-gray-600"
              />
            </a>
            <a href="/instagram">
              <Instagram
                size={55}
                className="hover:scale-[1.03] transition-all duration-300 p-3 hover:bg-pink-200 bg-pink-100 border border-white shadow-md rounded-xl text-gray-600"
              />
            </a>
            <a href="linkedin">
              <Linkedin
                size={55}
                className="hover:scale-[1.03] transition-all duration-300 hover:bg-blue-200 p-3 bg-blue-100 border border-white shadow-md rounded-xl text-gray-600"
              />
            </a>
          </div>
          <div className=" tracking-[1px] bg-white shadow-md text-[14px] rounded-xl  px-4 py-3 text-gray-800">
            <span>Design by HakobHakobyan</span>
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
