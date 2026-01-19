import type React from "react";
import Header from "../layouts/header/Header";
import Wrapper from "../UI/Wrapper";
import Main from "../layouts/main/Main";
import Footer from "../layouts/footer/Footer";

const App: React.FC = () => {
  return (
    <Wrapper className="w-full">
      <Header />
      <Main />
      <Footer />
    </Wrapper>
  );
};

export default App;
