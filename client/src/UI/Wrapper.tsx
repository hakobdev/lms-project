import type { ReactNode } from "react";
import type React from "react";

type WrapperPropsType = {
  children: ReactNode;
  className?: string;
};

const Wrapper: React.FC<WrapperPropsType> = ({ children, className }) => {
  return <div className={`${className} w-full`}>{children}</div>;
};

export default Wrapper;
