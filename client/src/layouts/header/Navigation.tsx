import type React from "react";

import NavigationList from "./Navigation-list";

const Navigation: React.FC = () => {
  return (
    <nav>
      <ul className="hidden lg:flex shadow-sm  p-2 rounded-2xl gap-3 border-gray-300 bg-white text-gray-800">
        <NavigationList />
      </ul>
    </nav>
  );
};

export default Navigation;
