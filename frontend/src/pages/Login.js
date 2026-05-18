import axios from "axios";
import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // const login = () => {
  //   if (!username || !password) {
  //     alert("Please enter both username and password");
  //     return;
  //   }
  //   localStorage.setItem("user", username);
  //   navigate("/landing");
  // };

  const login = async () => {

    if (!username || !password) {
      alert("Please enter both username and password");
      return;
    }

    try {

      const res = await axios.post("http://localhost:3001/login", {
        username,
        password
      });

      localStorage.setItem("user", res.data.username);

      navigate("/about");

    } catch (err) {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="auth-page">

      {/* LEFT IMAGE SIDE */}
      <div className="auth-image-side login-image">

        <div className="auth-overlay"></div>

        <div className="auth-content">

          <h1>
            Welcome to UlcerAI
          </h1>

          <p>
            Intelligent AI-powered Pressure Ulcer
            Detection & Explainable Clinical Analysis
          </p>

        </div>

      </div>

      {/* RIGHT FORM SIDE */}
      <div className="auth-form-side">

        <div className="auth-box">

          <h2>Login</h2>

          <form
            autoComplete="on"
            onSubmit={e => {
              e.preventDefault();
              login();
            }}
          >

            <p>Enter Username:</p>

            <input
              name="username"
              type="text"
              placeholder="Username"
              autoComplete="username"
              onChange={e => setUsername(e.target.value)}
              required
            />

            <p>Enter Password:</p>

            <input
              name="password"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              onChange={e => setPassword(e.target.value)}
              required
            />

            <button type="submit">
              Login
            </button>

          </form>

          <p onClick={() => navigate("/register")}>
            <b style={{ color: "red", marginBottom: "15px" }}>Register here</b>, if you are a new user!
          </p>

          <p
            onClick={() => {
              // localStorage.setItem("user", "Guest");
              const guestId =
                Math.floor(1000 + Math.random() * 9000);

              const guestUser = `Guest_${guestId}`;

              localStorage.setItem("user", guestUser);
              navigate("/about");
            }}
          >
            Continue as Guest
          </p>

        </div>

      </div>

    </div>
  );

  // return (
  //   <div className="login">
  //     <div className="left">
  //       <h1>Welcome to UlcerAI</h1>
  //     </div>
  //     <div className="right">
  //       <h2>Login</h2>
  //       <form
  //         autoComplete="on"
  //         onSubmit={e => {
  //           e.preventDefault();
  //           login();
  //         }}
  //       >
  //         <p>Enter Username:</p>
  //         <input
  //           name="username"
  //           type="text"
  //           placeholder="Username"
  //           autoComplete="username"
  //           onChange={e => setUsername(e.target.value)}
  //           required
  //         />
  //         <p>Enter Password:</p>
  //         <input
  //           name="password"
  //           type="password"
  //           placeholder="Password"
  //           autoComplete="current-password"
  //           onChange={e => setPassword(e.target.value)}
  //           required
  //         />
  //         <button type="submit">Login</button>
  //       </form>
  //       <p onClick={() => navigate("/register")}>Register here</p>
  //       <p
  //         onClick={() => {
  //           localStorage.setItem("user", "Guest");
  //           navigate("/about");
  //         }}
  //       >Continue as Guest</p>
  //     </div>
  //   </div>
  // );
}

export default Login;















// import { motion } from "framer-motion";
// import "./Login.css";
// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function Login() {

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const login = async () => {
//     try {
//       const res = await axios.post("http://localhost:3001/login", { username, password });
//       localStorage.setItem("user", res.data.username);
//       navigate("/about");
//     } catch {
//       alert("Invalid login");
//     }
//   };

//   const guest = () => {
//     const g = "guest_" + Math.floor(Math.random() * 10000);
//     localStorage.setItem("user", g);
//     localStorage.setItem("guest", "true");
//     navigate("/about");
//   };

//   return (
//     <div className="login-container">
//       <motion.div
//         className="login-card"
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1.0 }}
//       >
//         <h2>Welcome Back 👋</h2>
//         <form
//           autoComplete="on"
//           onSubmit={e => {
//             e.preventDefault();
//             login();
//           }}
//         >
//           <input
//             name="username"
//             type="text"
//             placeholder="Username"
//             autoComplete="username"
//             onChange={e => setUsername(e.target.value)}
//             required
//           />
//           <input
//             name="password"
//             type="password"
//             placeholder="Password"
//             autoComplete="current-password"
//             onChange={e => setPassword(e.target.value)}
//             required
//           />
//           <button type="submit">Login</button>
//         </form>
//         <p>
//           If new user, <span onClick={() => navigate("/register")}>Register here firstly</span>
//         </p>
//         <div className="guest" onClick={guest}>
//           Continue as Guest
//         </div>
//       </motion.div>
//     </div>
//   );
// }
// export default Login;