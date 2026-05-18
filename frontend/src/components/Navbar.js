import "./Navbar.css";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

function Navbar() {

  const navigate = useNavigate();
  const location = useLocation();
  const user = localStorage.getItem("user");
  const [fullName, setFullName] = useState("");

  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    if (location.pathname !== "/about") {
      navigate("/about");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth"
        });
      }, 300);
    } else {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth"
      });
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`http://localhost:3001/user/${user}`);
        setFullName(res.data.full_name);
      } catch (err) {
        console.error(err);
      }
    };

    if (user) fetchUser();
  }, [user]);

  return (
    <div className="navbar">

      <h2>UlcerAI</h2>

      <div className="nav-links">
        <div style={{ display: "flex", justifyContent: "space-between", gap: "500px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
            <li onClick={() => scrollTo("hero")}>Home</li>
            <li onClick={() => scrollTo("about")}>About</li>
            <li onClick={() => scrollTo("how")}>How Started</li>
            <li onClick={() => scrollTo("mission")}>Mission & Vision</li>
            <li onClick={() => scrollTo("tools")}>Tools & Techniques</li>
            <li onClick={() => scrollTo("predict")}>Predict</li>
            <li onClick={() => scrollTo("gradcam")}>Grad-CAM</li>
          </div>

          {/* <span className="profile" onClick={() => setOpen(!open)}>
            👤 {fullName || user}
          </span>

          {open && (
            <div className="dropdown">
              <p onClick={() => navigate("/profile")}>My Profile</p>
              <p onClick={() => {
                localStorage.clear();
                navigate("/");
              }}>Logout</p>
            </div>
          )} */}

          <div
            className="profile-dropdown"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <button className="profile-btn">{fullName || user} ▾</button>
            {open && (
              <div className="profile-dropdown-content">
                <p onClick={() => navigate("/profile")}>My Profile</p>
                <p onClick={() => {localStorage.clear(); navigate("/");}}>Logout</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;





// import "./Navbar.css";
// import { Link } from "react-router-dom";
// // import { useNavigate } from "react-router-dom";

// function Navbar() {

//   // const navigate = useNavigate();
//   const user = localStorage.getItem("user");

//   // const logout = () => {
//   //   localStorage.clear();
//   //   navigate("/");
//   // };

//   return (
//     <div className="navbar">

//       <h2>UlcerAI</h2>

//       <div className="nav-links">
//         <Link to="/about">About</Link>
//         <Link to="/predict">Predict</Link>
//         <Link className="user" to="/profile">👤 {user}</Link>
//       </div>

//     </div>
//   );
// }

// export default Navbar;