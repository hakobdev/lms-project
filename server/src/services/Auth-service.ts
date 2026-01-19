import AuthRepository from "../repositories/Auth-repository";
import bcrypt from "bcrypt";
import AppError from "../utils/appError";

const AuthService = {
  //SIGN IN USER
  signIn: async (userData: any) => {
    const existedUser = await AuthRepository.findUserByEmail(userData.email);

    if (!(await bcrypt.compare(userData.password, existedUser.password))) {
      throw new AppError("Wrong Data! Please try again!", 401);
    }

    return await AuthRepository.signIn(existedUser.email);
  },

  //SIGN UP USER
  signUp: async (userData: any) => {
    const repoData = {
      ...userData,
      password: await bcrypt.hash(userData.password, 10),
    };

    return await AuthRepository.signUp(repoData);
  },
};

export default AuthService;
