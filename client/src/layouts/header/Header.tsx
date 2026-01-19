import { Link } from "react-router-dom";
import Button from "../../UI/Button";
import Container from "../../UI/Container";
import Navigation from "./Navigation";
import { useEffect, useState } from "react";
import SignUp from "../../auth/sign-up/Sign-up";
import SignIn from "../../auth/sign-in/Sign-in";
import { Menu, X } from "lucide-react";
import MenuModal from "./Menu-modal";
import { LogIn, User } from "lucide-react";
import storeHooks from "../../hooks/storeHooks";

const Header: React.FC = () => {
  const [openSignWindow, setOpenSignWindow] = useState(false);
  const [registerStatus, setRegisterStatus] = useState(false);

  const [menuModal, setMenuModal] = useState(false);

  const isAuth = storeHooks.useAppSelector(
    (state) => state.auth.isAuthenticated
  );

  useEffect(() => {
    if (isAuth) {
      setOpenSignWindow(false);
    }
  }, [isAuth]);

  return (
    <header className="w-full bg-blue-50 flex justify-center">
      <Container className="flex justify-between items-center px-10 py-3">
        {/* LOGO */}
        <div>
          <Link className="flex items-center gap-2 cursor-pointer" to="/">
            <img src="/logo.png" alt="Logo" className="w-12 h-12" />
            <span className="tracking-[2px] text-xl font-medium bg-linear-to-r from-blue-400 to-blue-900 bg-clip-text text-transparent">
              SkillForge
            </span>
          </Link>
        </div>

        {/* NVIGATION */}
        <Navigation />

        {/* CREATE ACCOUNT */}
        {isAuth ? (
          <User
            size={32}
            className="hidden lg:flex text-blue-500 cursor-pointer hover:text-blue-900 transition-all"
          />
        ) : (
          <Button
            onClick={() => setOpenSignWindow(true)}
            className="hidden lg:flex text-[14px] bg-linear-to-r from-blue-400 to-blue-900 text-white px-4 py-1.5 rounded-xl cursor-pointer hover:scale-[1.06] transition-all duration-400 opacity-90 hover:opacity-100"
          >
            Create Account
          </Button>
        )}

        {menuModal ? (
          <X
            size={32}
            onClick={() => setMenuModal(!menuModal)}
            className="lg:hidden text-blue-500 cursor-pointer hover:text-blue-900 transition-all"
          />
        ) : (
          <div className="flex items-center gap-2.5 lg:hidden">
            {isAuth ? (
              <User
                size={32}
                className="text-blue-500 cursor-pointer hover:text-blue-900 transition-all"
              />
            ) : (
              <LogIn
                onClick={() => setOpenSignWindow(true)}
                className=" text-blue-500 cursor-pointer hover:text-blue-900 transition-all"
                size={32}
              />
            )}

            <Menu
              onClick={() => setMenuModal(!menuModal)}
              className="text-blue-500 cursor-pointer  hover:text-blue-900 transition-all"
              size={32}
            />
          </div>
        )}
      </Container>
      {openSignWindow &&
        (registerStatus ? (
          <SignIn
            setOpenSignWindow={setOpenSignWindow}
            setRegisterStatus={setRegisterStatus}
          />
        ) : (
          <SignUp
            setOpenSignWindow={setOpenSignWindow}
            setRegisterStatus={setRegisterStatus}
          />
        ))}

      {menuModal && <MenuModal setMenuModal={setMenuModal} />}
    </header>
  );
};

export default Header;
