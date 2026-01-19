import User from "../models/User-model";
import { generateToken } from "../services/JWT-service";
import AppError from "../utils/appError";

const AuthRepository = {
  // SIGN IN USER TO MONGO DB
  signIn: async (email: string) => {
    try {
      const user = await User.findOne({ email: email });
      if (!user) throw new AppError("User not found!", 404);
      const token = generateToken({
        id: user._id.toString(),
        email: user.email,
      });

      return {
        user: {
          id: user._id.toString(),
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        },
        token: token,
      };
    } catch (err: any) {
      throw new AppError(err.message, err.statusCode || 500);
    }
  },

  // SIGN UP USER TO MONGO DB
  signUp: async (repoData: any) => {
    try {
      const newUser = new User(repoData);
      await newUser.save();

      const token = generateToken({
        id: newUser._id.toString(),
        email: newUser.email,
      });

      return {
        user: {
          id: newUser._id.toString(),
          email: newUser.email,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
        },
        token: token,
      };
    } catch (err: any) {
      throw new AppError(err.message, err.statusCode || 500);
    }
  },

  //FIND USER BY EMAIL
  findUserByEmail: async (email: string) => {
    try {
      const existedUser = await User.findOne({ email: email });
      if (!existedUser) {
        throw new AppError("Wrong Data! Please try again!", 401);
      }
      return existedUser;
    } catch (err: any) {
      throw new AppError(err.message, err.statusCode || 500);
    }
  },
};

export default AuthRepository;
