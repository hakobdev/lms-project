import type React from "react";
import Button from "../../UI/Button";
import { StepForward } from "lucide-react";
import storeHooks from "../../hooks/storeHooks";
import { useState } from "react";
import authThunk from "../../store/thunks/authThunks";
import { useNavigate } from "react-router-dom";

const SignInForm: React.FC = () => {
  const [signInData, setSignInData] = useState({
    email: "",
    password: "",
  });

  const dispatch = storeHooks.useAppDispatch();
  const navigate = useNavigate();

  const onInputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignInData({ ...signInData, [e.target.name]: e.target.value });
  };

  const onFormClickHandler = async (
    e: React.SyntheticEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    const result = await dispatch(authThunk.signIn(signInData));
    if (result.payload.user) {
      navigate("/");
    } else {
      navigate("/error");
    }
  };

  return (
    <form
      onSubmit={onFormClickHandler}
      className="flex flex-col gap-2.5 text-[10px] pt-1.5"
    >
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-col gap-0.5">
            <label className="text-gray-800 font-semibold">Email address</label>
            <input
              className=" border border-gray-400 px-2.5 py-1 rounded-sm"
              type="text"
              placeholder="Enter your email address"
              name="email"
              value={signInData.email}
              onChange={onInputChangeHandler}
            />
          </div>

          <div className="flex flex-col gap-0.5">
            <label className="text-gray-800 font-semibold">Password</label>
            <input
              className=" border border-gray-400 px-2.5 py-1 rounded-sm"
              type="password"
              placeholder="Enter your email address"
              name="password"
              value={signInData.password}
              onChange={onInputChangeHandler}
            />
          </div>
        </div>
      </div>
      <Button className="cursor-pointer hover:bg-gray-400 hover:text-gray-900 bg-gray-900 rounded-sm text-white text-center py-2 mt-4 w-full flex justify-center items-center gap-1.5 font-semibold">
        Continue
        <StepForward size={9} />
      </Button>
    </form>
  );
};

export default SignInForm;
