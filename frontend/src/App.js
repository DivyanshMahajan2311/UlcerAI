import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Landing from "./pages/Landing";
import Predict from "./pages/Predict";
import GradcamPage from "./pages/GradcamPage";
import Profile from "./pages/Profile";

import UploadPage from "./pages/UploadPage";
import CameraPage from "./pages/CameraPage";

function Layout() {
  const location = useLocation();

  const hide = location.pathname === "/" || location.pathname === "/register";

  return (
    <>
      {!hide && <Navbar />}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<Landing />} />
        <Route path="/predict" element={<Predict />} />
        <Route path="/gradcam" element={<GradcamPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/camera" element={<CameraPage />} />
      </Routes>

      {!hide && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
















// import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Navbar from "./components/Navbar";
// import About from "./pages/About";
// import Predict from "./pages/Predict";
// import UploadPage from "./pages/UploadPage";
// import CameraPage from "./pages/CameraPage";
// import Profile from "./pages/Profile";
// import Footer from "./components/Footer";

// function Layout() {
//   const location = useLocation();

//   // const hideNavbar = location.pathname === "/" || location.pathname === "/register";

//   const hideLayout = ["/", "/register"].includes(location.pathname);

//   return (
//     <>
//       {/* {!hideNavbar && <Navbar />} */}
//       {!hideLayout && <Navbar />}

//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/predict" element={<Predict />} />
//         <Route path="/upload" element={<UploadPage />} />
//         <Route path="/camera" element={<CameraPage />} />
//         <Route path="/profile" element={<Profile />} />
//         <Route path="/about" element={<About />} />
//       </Routes>

//       {!hideLayout && <Footer />}
//       {/* {!hideNavbar && <Footer />} */}
//     </>
//   );
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <Layout />
//     </BrowserRouter>
//   );
// }

// export default App;