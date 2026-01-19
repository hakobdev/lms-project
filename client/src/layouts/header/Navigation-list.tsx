import type React from "react";
import navigationListArray from "./NavigationListArray";
import { NavLink } from "react-router-dom";

const NavigationList: React.FC = () => {
  return navigationListArray.map((child, id) => {
    return (
      <li key={id} className="list-none">
        <NavLink
          to={child.href}
          className={({ isActive }) =>
            `px-2.5 py-1.5 rounded-xl text-blue-900 cursor-pointer hover:text-blue-600 flex *:gap-0.5 text-[14px] items-center gap-1.5
            ${isActive ? "bg-blue-100" : "bg-white"}
            `
          }
        >
          {<child.icon size={15} />}
          {child.title}
        </NavLink>
      </li>
    );
  });
};

export default NavigationList;
