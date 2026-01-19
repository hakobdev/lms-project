import type React from "react";
import { X } from "lucide-react";
import google_logo from "../../assets/Logo-google-icon-PNG.png";
import SignUpForm from "./SignUpForm";
import { useEffect } from "react";

type SignUpPropsType = {
  setOpenSignWindow: (val: boolean) => void;
  setRegisterStatus: (val: boolean) => void;
};

//SIGN UP
const SignUp: React.FC<SignUpPropsType> = ({
  setOpenSignWindow,
  setRegisterStatus,
}) => {
  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, []);

  return (
    <div
      onClick={() => {
        setRegisterStatus(false);
        setOpenSignWindow(false);
      }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm  flex justify-center z-10"
    >
      <div className="flex flex-col">
        <div
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="w-[290px] h-[380px] bg-white py-2.5 px-5 rounded-t-xl mt-10 relative"
        >
          <X
            className="absolute right-3 top-3 cursor-pointer text-gray-400 hover:text-black transition-[1s]"
            size={15}
            onClick={() => {
              setRegisterStatus(false);
              setOpenSignWindow(false);
            }}
          />
          <div className="flex items-center justify-center mt-1">
            <h2 className="text-center font-semibold text-gray-900 pt-3 text-md">
              Create your account
            </h2>
          </div>
          <p className="text-[11px] text-gray-400 text-center">
            Welcome! Please fill in the ditails to get started.
          </p>

          <div className="flex items-center justify-center mt-5.5 gap-1.5 bg-gray-100 pt-1.5 pb-1.5 rounded-md cursor-pointer hover:bg-gray-200">
            <img src={google_logo} alt="google-logo" className="w-3.5" />
            <span className="text-[12px] text-gray-500">
              Continue with Google
            </span>
          </div>
          <div className="flex justify-between items-center gap-1.5 mt-4">
            <div className="w-[50%] border-b border-gray-300"></div>
            <span className="text-sm text-gray-400">or</span>
            <div className="w-[50%] border-b border-gray-300"></div>
          </div>
          <SignUpForm />
        </div>
        <div
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="text-[11px] text-center bg-gray-100 border-t border-gray-200 px-2.5 py-4 rounded-b-xl flex gap-1 justify-center items-center"
        >
          <span className="text-gray-500 ">Already have an account?</span>
          <span
            onClick={(e) => {
              e.stopPropagation();
              setRegisterStatus(true);
            }}
            className="font-semibold cursor-pointer text-gray-800 hover:text-gray-500 underline "
          >
            Sing in
          </span>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
