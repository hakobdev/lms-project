import type React from "react";
import { StepForward } from "lucide-react";
import { useState } from "react";
import Button from "../../UI/Button";
import authThunk from "../../store/thunks/authThunks";
import storeHooks from "../../hooks/storeHooks";

const SignUpForm: React.FC = () => {
  const [signUpData, setSignUpData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const dispatch = storeHooks.useAppDispatch();

  const onInputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignUpData({ ...signUpData, [e.target.name]: e.target.value });
  };

  const onFormClickHandler = async (
    e: React.SyntheticEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    await dispatch(authThunk.signUp(signUpData));
  };

  return (
    <form
      onSubmit={onFormClickHandler}
      className="flex flex-col gap-2.5 text-[10px] pt-1.5"
    >
      <div className="flex justify-between items-center ">
        <div className="flex flex-col w-[48%] gap-0.5">
          <label className="text-gray-800 font-semibold">First name</label>
          <input
            className=" border border-gray-400 px-2.5 py-1 rounded-sm"
            type="text"
            name="firstName"
            value={signUpData.firstName}
            placeholder="First name"
            onChange={onInputChangeHandler}
          />
        </div>
        <div className="flex flex-col w-[48%] gap-0.5">
          <label className="text-gray-800 font-semibold">Last name</label>
          <input
            className=" border border-gray-400 px-2.5 py-1 rounded-sm"
            type="text"
            name="lastName"
            value={signUpData.lastName}
            placeholder="Last name"
            onChange={onInputChangeHandler}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-col gap-0.5">
          <label className="text-gray-800 font-semibold">Email address</label>
          <input
            className=" border border-gray-400 px-2.5 py-1 rounded-sm"
            type="text"
            name="email"
            value={signUpData.email}
            placeholder="Enter your email address"
            onChange={onInputChangeHandler}
          />
        </div>
        <div className="flex flex-col gap-0.5">
          <label className="text-gray-800 font-semibold">Password</label>
          <input
            className=" border border-gray-400 px-2.5 py-1 rounded-sm"
            type="password"
            name="password"
            value={signUpData.password}
            placeholder="Enter your password"
            onChange={onInputChangeHandler}
          />
        </div>
      </div>
      <Button
        type="submit"
        className="cursor-pointer hover:bg-gray-400 hover:text-gray-900 bg-gray-900 rounded-sm text-white text-center py-2 mt-4 w-full flex justify-center items-center gap-1.5 font-semibold"
      >
        Continue
        <StepForward size={9} />
      </Button>
    </form>
  );
};

export default SignUpForm;
