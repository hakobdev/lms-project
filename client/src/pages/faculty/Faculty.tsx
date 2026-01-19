import type React from "react";
import sampleTeachers from "../../assets/dummyFaculty";
import RatingStars from "../../components/RatingStars";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { Linkedin } from "lucide-react";
import { Instagram } from "lucide-react";
import Container from "../../UI/Container";

const Faculty: React.FC = () => {
  return (
    <div>
      {/* FIRST DIV */}
      <div className=" px-3 py-13 bg-linear-to-br from-blue-50 via-white to-purple-50">
        <Container className="flex flex-col gap-5 text-center justify-center items-center">
          <h1 className="text-7xl font-serif font-medium text-blue-500">
            Meet Our Faculty
          </h1>
          <div className="w-[100px] h-1 rounded-2xl bg-linear-to-r  from-blue-100 to-blue-500"></div>
          <p className="text-blue-500 text-lg font-md w-[45%] text-center">
            Learn from industry experts and academic pioneers dedicated to your
            success
          </p>
        </Container>
      </div>
      {/* SECOND DIV */}
      <div className="w-full min-h-[80vh] px-3 py-13 bg-linear-to-br from-blue-50 via-white to-purple-50">
        <Container className="flex flex-wrap items-center justify-center gap-10">
          {sampleTeachers.map((el) => {
            return (
              <div
                key={el.id}
                className="w-[250px] h-[390px] flex flex-col justify-between items-center  border rounded-3xl
                 shadow-xl border-gray-200 py-5 hover:border-purple-400 transition-all 
                 duration-400 cursor-pointer hover:shadow-2xl"
              >
                <div className="relative h-auto w-fit flex flex-col items-center">
                  <img
                    className="w-30 h-30 object-cover rounded-[50%]"
                    src={el.image}
                    alt={el.name}
                  />
                  <span className="text-md absolute -bottom-2 bg-linear-to-r text-white py-2 px-2 rounded-4xl from-green-300 to-green-600">
                    {`${el.experience} Exp`}
                  </span>
                </div>
                <div>
                  <h1 className="text-black text-xl font-semibold font-serif">
                    {el.name}
                  </h1>
                  <p className="text-purple-500">{el.qualification}</p>
                </div>
                <p className="text-gray-500 text-sm text-center w-[80%]">
                  {el.bio}
                </p>
                <RatingStars val={el.initialRating} size={20} />
                <div className="flex justify-center items-center gap-3.5 *:hover:-translate-y-1 *:transition-all *:duration-300">
                  <Link
                    className="rounded-xl w-[45px] h-[45px] bg-linear-to-r from-green-200 to-green-400 flex justify-center items-center"
                    to={el.email}
                  >
                    <Mail />
                  </Link>
                  <Link
                    className="rounded-xl w-[45px] h-[45px] bg-linear-to-r from-blue-200 to-blue-400 flex justify-center items-center"
                    to={el.linkedin}
                  >
                    <Linkedin />
                  </Link>
                  <Link
                    className="rounded-xl w-[45px] h-[45px] bg-linear-to-r from-pink-200 to-pink-400 flex justify-center items-center"
                    to={el.instagram}
                  >
                    <Instagram />
                  </Link>
                </div>
              </div>
            );
          })}
        </Container>
      </div>
    </div>
  );
};

export default Faculty;
