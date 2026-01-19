import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";

const storeHooks = {
  useAppDispatch: useDispatch.withTypes<AppDispatch>(),
  useAppSelector: useSelector.withTypes<RootState>(),
};

export default storeHooks;
