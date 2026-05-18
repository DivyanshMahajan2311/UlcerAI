import axios from "axios";
import "./Register.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {

  const navigate = useNavigate();

  const [profilePic, setProfilePic] = useState(null);

  // const [user, setUser] = useState({});
  const [user, setUser] = useState({
    username: "",
    full_name: "",
    age: "",
    email: "",
    phone: ""
  });
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");

  const register = async () => {

    if (!user.username || !pass) {
      alert("Username and password required");
      return;
    }

    if (pass !== confirm) {
      alert("Passwords do not match");
      return;
    }

    try {

      // await axios.post("http://localhost:3001/register", {
      //   username: user.username,
      //   password: pass
      // });

      // await axios.post("http://localhost:3001/register", {
      //   username: user.username,
      //   password: pass,
      //   full_name: user.full_name,
      //   age: user.age,
      //   email: user.email,
      //   phone: user.phone
      // });

      const formData = new FormData();

      formData.append("username", user.username);
      formData.append("password", pass);
      formData.append("full_name", user.full_name);
      formData.append("age", user.age);
      formData.append("email", user.email);
      formData.append("phone", user.phone);

      if (profilePic) {
        formData.append("image", profilePic);
      }

      await axios.post(
        "http://localhost:3001/register",
        formData
      );

      alert("Registered successfully!");
      navigate("/");

    } catch (err) {
      alert("User already exists or invalid input");
    }
  };

  return (
    <div className="auth-page-r register-page">

      {/* LEFT FORM */}
      <div className="auth-form-side-r">

        <div className="auth-box-r">

          <h2>Create Account</h2>

          <input
            placeholder="Username"
            onChange={(e) => setUser({ ...user, username: e.target.value })}
          />

          <input
            placeholder="Full Name"
            onChange={(e) => setUser({ ...user, full_name: e.target.value })}
          />

          <input
            placeholder="Age"
            onChange={(e) => setUser({ ...user, age: e.target.value })}
          />

          <input
            placeholder="Email"
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />

          <input
            placeholder="Phone"
            onChange={(e) => setUser({ ...user, phone: e.target.value })}
          />

          <div className="profile-upload">

            <label>
              Upload Profile Picture
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setProfilePic(e.target.files[0])}
            />

          </div>

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPass(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            onChange={(e) => setConfirm(e.target.value)}
          />

          <button onClick={register}>
            Register
          </button>

          <p onClick={() => navigate("/")}>
            Already registered! <b style={{ color: "#096b3f" }}>Login here</b>
          </p>

        </div>

      </div>

      {/* RIGHT IMAGE */}
      <div className="auth-image-side-r register-image">

        <div className="auth-content-r">

          <h1>
            Join UlcerAI
          </h1>

          <p>
            Smart AI-powered ulcer prediction,
            Grad-CAM explainability, and clinical
            healthcare assistance.
          </p>

        </div>

      </div>

    </div>
  );

  // return (
  //   <div className="login">

  //     {/* LEFT SIDE → FORM */}
  //     <div className="right">

  //       <h2>Register</h2>

  //       <input placeholder="Username"
  //         onChange={(e) => setUser({ ...user, username: e.target.value })} />

  //       <input placeholder="Full Name"
  //         onChange={(e) => setUser({ ...user, full_name: e.target.value })}
  //       />

  //       <input placeholder="Age"
  //         onChange={(e) => setUser({ ...user, age: e.target.value })}
  //       />

  //       <input placeholder="Email"
  //         onChange={(e) => setUser({ ...user, email: e.target.value })}
  //       />

  //       <input placeholder="Phone"
  //         onChange={(e) => setUser({ ...user, phone: e.target.value })}
  //       />

  //       <div className="profile-upload">

  //         <label>
  //           Upload Profile Picture
  //         </label>

  //         <input
  //           type="file"
  //           accept="image/*"
  //           onChange={(e) => setProfilePic(e.target.files[0])}
  //         />

  //       </div>

  //       {/* <input placeholder="Full Name"/>
  //       <input placeholder="Age"/>
  //       <input placeholder="Email"/>
  //       <input placeholder="Phone"/> */}

  //       <input type="password" placeholder="Password"
  //         onChange={(e) => setPass(e.target.value)} />

  //       <input type="password" placeholder="Confirm Password"
  //         onChange={(e) => setConfirm(e.target.value)} />

  //       <button onClick={register}>Register</button>

  //       <p onClick={() => navigate("/")}>
  //         Already registered? Login here
  //       </p>

  //     </div>

  //     {/* RIGHT SIDE → TEXT */}
  //     <div className="left">
  //       <h1>Welcome to UlcerAI</h1>
  //       <p>Create your account to start detecting pressure ulcers using AI</p>
  //     </div>

  //   </div>
  // );
}

export default Register;











// import { motion } from "framer-motion";
// import "./Register.css";
// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function Register() {

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const navigate = useNavigate();

//   const register = async () => {
//     try {
//       await axios.post("http://localhost:3001/register", {
//         username,
//         password
//       });

//       alert("Registered successfully!");
//       navigate("/");

//     } catch {
//       alert("User already exists or invalid input");
//     }
//   };

//   const guest = () => {
//     const g = "guest_" + Math.floor(Math.random() * 10000);
//     localStorage.setItem("user", g);
//     localStorage.setItem("guest", "true");
//     navigate("/about");
//   };

//   return (
//     <div className="register-container">

//       <motion.div
//         className="register-card"
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//       >

//         <h2>Create Account 📝</h2>

//         <input
//           maxLength={20}
//           placeholder="Username"
//           onChange={(e) => setUsername(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Password (8–15 characters)"
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button onClick={register}>Register</button>

//         {/* Login Link */}
//         <p>
//           Already registered, <span onClick={() => navigate("/")}>login here</span>
//         </p>

//         {/* Guest */}
//         <div className="guest" onClick={guest}>
//           Continue as Guest
//         </div>

//       </motion.div>

//     </div>
//   );
// }

// export default Register;