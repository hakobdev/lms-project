import type { ReactNode } from "react";
import type React from "react";

type ContainerPropsType = {
  children: ReactNode;
  className?: string;
};

const Container: React.FC<ContainerPropsType> = ({ children, className }) => {
  return (
    <div className={`${className} w-full m-auto max-w-[1200px]`}>
      {children}
    </div>
  );
};

export default Container;
