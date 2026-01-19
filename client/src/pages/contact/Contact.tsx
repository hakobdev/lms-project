import type React from "react";
import Container from "../../UI/Container";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { User } from "lucide-react";
import { Mail } from "lucide-react";
import { Phone } from "lucide-react";
import { MessageSquare } from "lucide-react";
import { MessageCircleDashed } from "lucide-react";
import { MessageCircle } from "lucide-react";

const Contact: React.FC = () => {
  return (
    <div className="w-full min-h-[80vh] py-10">
      <Container className="w-full flex flex-col justify-center items-center gap-10 px-2">
        {/* Title */}
        <h1
          className="inline-block text-[40px] font-serif font-semibold
                     bg-linear-to-r from-purple-500 to-blue-700
                     bg-clip-text text-transparent
                     border border-gray-200 py-1.5 px-5
                     shadow-md rounded-4xl"
        >
          Contact Us
        </h1>
        {/* Content */}
        <div className="w-full flex py-3.5 px-2 flex-col mt-5 lg:flex-row justify-center items-center">
          {/* LEFT SIDE (relative parent) */}

          <div className="relative w-[75%] md:w-[55%] lg:w-[40%] p-1 ">
            {/* Gradient shadow */}
            <div
              className="absolute inset-0 blur-xs 
                         bg-linear-to-r from-purple-300 to-blue-400 rounded-xl "
            ></div>

            {/* Main gradient box */}
            <div
              className="relative rounded-xl
                        bg-white"
            >
              <form className="rounded-xl flex flex-col font-serif gap-5 p-6 bg-white">
                <div className="w-full flex gap-3 ">
                  <div className="w-[50%] flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="text-[13px] flex items-center gap-1"
                    >
                      <User size={15} className=" text-violet-500" />
                      Full name *
                    </label>
                    <input
                      className="hover:border-violet-500 duration-300 p-2.5 border border-gray-300 rounded-lg text-[13px] focus:placeholder-transparent"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="w-[50%] flex flex-col gap-2">
                    <label
                      className="text-[13px] flex items-center gap-1"
                      htmlFor="email "
                    >
                      <Mail size={15} className=" text-blue-500" />
                      Email *
                    </label>
                    <input
                      className="hover:border-blue-500 duration-300 p-2.5 border border-gray-300 rounded-lg text-[13px] focus:placeholder-transparent"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="phone"
                    className="text-[13px] flex items-center gap-1 "
                  >
                    <Phone size={15} className=" text-green-500" />
                    Phone number *
                  </label>
                  <input
                    type="text"
                    className="hover:border-green-500 duration-300 p-2.5 border border-gray-300 rounded-lg text-[13px] focus:placeholder-transparent"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="subject"
                    className="text-[13px] flex items-center gap-1"
                  >
                    <MessageSquare className="text-purple-500" size={13} />
                    Select *
                  </label>
                  <select
                    name="subject"
                    id=""
                    className="hover:border-purple-500 duration-300 cursor-pointer p-2.5  border border-gray-300 rounded-lg text-[14px]"
                  >
                    <option value="">--Select a subject--</option>
                    <option value="inquiry">Generak Inquiry</option>
                    <option value="collabortion">Procjet Collabortion</option>
                    <option value="feadback">Feadback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="flex items-center gap-1">
                    <MessageCircleDashed size={13} className="text-blue-500" />
                    Message *
                  </label>
                  <textarea
                    name="message"
                    id=""
                    className="hover:border-blue-500 duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none
                     h-[120px] p-2.5 border border-gray-300 rounded-lg text-[13px]
                     focus:placeholder-transparent"
                    placeholder="Tell us about your project or inquiry"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="hover:bg-gray-800 w-full bg-gray-500 rounded-4xl cursor-pointer text-gray-50 py-3"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="w-full lg:w-[60%] flex justify-center items-center">
            <DotLottieReact
              autoplay
              loop
              src="https://lottie.host/ac4c15bc-2e12-4a63-aff3-179dda5e66b3/pYS0BydBHy.lottie"
            />
          </div>
        </div>
        <p
          className="flex flex-row items-center gap-1 text-gray-600 bg-linear-to-r
                     text-md shadow-sm from-purple-50 to-blue-50 rounded-4xl px-4.5 py-2.5
                     text-center
                     "
        >
          <MessageCircle size={13} className="text-purple-500 " />
          All messages are sent directly to WhatsApp for immediate response
        </p>
      </Container>
    </div>
  );
};

export default Contact;
