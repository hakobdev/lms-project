import type React from "react";
import navigationListArray from "./NavigationListArray";
import { NavLink } from "react-router-dom";
import { useEffect } from "react";

type MenuModalPropsType = {
  setMenuModal: (val: boolean) => void;
};

const MenuModal: React.FC<MenuModalPropsType> = ({ setMenuModal }) => {
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 925) {
        setMenuModal(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setMenuModal]);

  return (
    <div className=" z-10 w-[90%] bg-white border border-gray-200 flex justify-center absolute top-17 rounded-xl shadow-sm">
      <ul className="flex flex-col justify-start w-full p-2 gap-3">
        {navigationListArray.map((el) => (
          <li key={el.id} className="list-none">
            <NavLink
              onClick={() => setMenuModal(false)}
              to={el.href}
              className={({ isActive }) =>
                `flex gap-2.5 text-blue-500 text-sm items-center w-full p-2.5 rounded-md duration-150 ${
                  isActive ? "bg-blue-100" : "hover:bg-gray-100"
                }`
              }
            >
              <el.icon className="text-blue-400" />
              <span>{el.title}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MenuModal;
