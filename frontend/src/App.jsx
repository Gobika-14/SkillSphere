
import { useState } from "react";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="container">
      <div className="card">
        <h1>SkillSphere</h1>
        <p>Learning | Skills | Growth</p>

        <h2>{isLogin ? "User Login" : "Create Account"}</h2>

        <form>
          {!isLogin && (
            <input type="text" placeholder="Full Name" required />
          )}

          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />

          <button type="submit">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p onClick={() => setIsLogin(!isLogin)}>
          {isLogin
            ? "New user? Register"
            : "Already registered? Login"}
        </p>
      </div>
    </div>
  );
}

export default App;
