import { Outlet, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import "./App.css";

const hideLayoutOn = ["/login", "/register"];

function App() {
  const { pathname } = useLocation();
  const hideLayout = hideLayoutOn.includes(pathname);

  return (
    <>
      <Toaster position="top-right" />
      {!hideLayout && <Navbar />}
      <Outlet />
      {!hideLayout && <Footer />}
    </>
  );
}

export default App;