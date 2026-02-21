import React, { useState } from "react";

function Login({ setUser }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [showForgot, setShowForgot] = useState(false);
  const [resetUser, setResetUser] = useState("");
  const [newPass, setNewPass] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // ✅ Multiple Users List (State so we can update password)
  const [users, setUsers] = useState([
    { username: "admin", password: "143" },
    { username: "user1", password: "143" },
    { username: "subha", password: "143" }
  ]);

  // LOGIN FUNCTION
  const handleLogin = () => {

    const foundUser = users.find(
      (user) =>
        user.username === username &&
        user.password === password
    );

    if (foundUser) {
      localStorage.setItem("user", username);
      setUser(username);
      setError("");
    } else {
      setError("Invalid Username or Password ❌");
    }
  };

  // RESET PASSWORD FUNCTION
  const handleReset = () => {

    const userIndex = users.findIndex(
      (user) => user.username === resetUser
    );

    if (userIndex === -1) {
      setError("Username not found ❌");
      return;
    }

    const updatedUsers = [...users];
    updatedUsers[userIndex].password = newPass;

    setUsers(updatedUsers);

    setSuccessMsg("Password Updated Successfully ✅");
    setError("");

    setResetUser("");
    setNewPass("");
  };

  return (
    <div>

      <h2>Login</h2>

      {/* LOGIN FORM */}
      {!showForgot && (
        <>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ padding: "10px", margin: "10px" }}
          />

          <br />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: "10px", margin: "10px" }}
          />

          <br />

          <button className="mood-btn" onClick={handleLogin}>
            Login
          </button>

          <p
            style={{ cursor: "pointer", marginTop: "10px" }}
            onClick={() => {
              setShowForgot(true);
              setError("");
            }}
          >
            Forgot Password?
          </p>
        </>
      )}

      {/* FORGOT PASSWORD FORM */}
      {showForgot && (
        <>
          <h3>Reset Password</h3>

          <input
            type="text"
            placeholder="Enter Username"
            value={resetUser}
            onChange={(e) => setResetUser(e.target.value)}
            style={{ padding: "10px", margin: "10px" }}
          />

          <br />

          <input
            type="password"
            placeholder="Enter New Password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            style={{ padding: "10px", margin: "10px" }}
          />

          <br />

          <button className="mood-btn" onClick={handleReset}>
            Reset Password
          </button>

          <p
            style={{ cursor: "pointer", marginTop: "10px" }}
            onClick={() => {
              setShowForgot(false);
              setSuccessMsg("");
            }}
          >
            Back to Login
          </p>
        </>
      )}

      {/* ERROR + SUCCESS */}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {successMsg && <p style={{ color: "lightgreen" }}>{successMsg}</p>}

    </div>
  );
}

export default Login;
