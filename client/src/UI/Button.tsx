import type { ReactNode } from "react";
import type React from "react";

type ButtonPropsType = {
  type?: "button" | "submit";
  children: ReactNode;
  className: string;
  onClick?: () => void;
};

const Button: React.FC<ButtonPropsType> = ({
  children,
  className,
  type,
  onClick,
}) => {
  return (
    <button type={type} onClick={onClick} className={`${className}`}>
      {children}
    </button>
  );
};

export default Button;
