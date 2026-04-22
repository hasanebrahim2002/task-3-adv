import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import { IoArrowForward } from "react-icons/io5";
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import AboutUs from "./pages/AboutUs/AboutUs";
import Academics from "./pages/Academics/Academics";
import Admissions from "./pages/Admissions/Admissions";
import StudentLife from "./pages/StudentLife/StudentLife";

function App() {
  return (
    <>
      <Header text="Admission is Open, Grab your seat now">
        <IoArrowForward className="iconHead" />
      </Header>
      <Navbar
        links={[
          {
            path: "/",
            content: "Home",
          },
          {
            path: "/about",
            content: "About Us",
          },
          {
            path: "/academics",
            content: "Academics",
          },
          {
            path: "/admissions",
            content: "Admissions",
          },
          {
            path: "/studentLife",
            content: "Student Life",
          },
        ]}
        btn="Contact"
      />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<AboutUs />}></Route>
        <Route path="/academics" element={<Academics />}></Route>
        <Route path="/admissions" element={<Admissions />}></Route>
        <Route path="/studentLife" element={<StudentLife />}></Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
