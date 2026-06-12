import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  loginUser,
  registerUser,
} from "./api";
import "./App.css";

type Mode = "login" | "register";

function App() {
  const [mode, setMode] = useState<Mode>("login");

  const [registerForm, setRegisterForm] = useState<RegisterRequest>({
    fullName: "",
    phone: "",
    email: "",
    password: "",
  });

  const [loginForm, setLoginForm] = useState<LoginRequest>({
    phone: "",
    password: "",
  });

  const [user, setUser] = useState<AuthResponse | null>(null);
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser) as AuthResponse;
        setUser(parsedUser);
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  const handleRegisterChange = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setRegisterForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLoginChange = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setLoginForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const data = await registerUser(registerForm);

      setUser(data);
      setMessage(data.message || "Registration successful");
      localStorage.setItem("user", JSON.stringify(data));

      setRegisterForm({
        fullName: "",
        phone: "",
        email: "",
        password: "",
      });
    } catch (err) {
      setError("Ошибка регистрации. Проверь данные или backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const data = await loginUser(loginForm);

      setUser(data);
      setMessage(data.message || "Login successful");
      localStorage.setItem("user", JSON.stringify(data));

      setLoginForm({
        phone: "",
        password: "",
      });
    } catch (err) {
      setError("Ошибка входа. Проверь телефон или пароль.");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    setMessage("Вы вышли из аккаунта");
    setError("");
  };

  return (
    <div className="app">
      <div className="auth-card">
        <h1>Didar Store</h1>
        <p className="subtitle">Kaspi-like marketplace</p>

        {user ? (
          <div className="profile-box">
            <h2>Добро пожаловать!</h2>

            <p>
              <b>ID:</b> {user.userId}
            </p>

            <p>
              <b>Name:</b> {user.fullName}
            </p>

            <p>
              <b>Phone:</b> {user.phone}
            </p>

            <p>
              <b>Role:</b> {user.role}
            </p>

            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </div>
        ) : (
          <>
            <div className="tabs">
              <button
                type="button"
                className={mode === "login" ? "active" : ""}
                onClick={() => {
                  setMode("login");
                  setError("");
                  setMessage("");
                }}
              >
                Login
              </button>

              <button
                type="button"
                className={mode === "register" ? "active" : ""}
                onClick={() => {
                  setMode("register");
                  setError("");
                  setMessage("");
                }}
              >
                Register
              </button>
            </div>

            {mode === "login" && (
              <form className="form" onSubmit={handleLogin}>
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone"
                  value={loginForm.phone}
                  onChange={handleLoginChange}
                  required
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={loginForm.password}
                  onChange={handleLoginChange}
                  required
                />

                <button type="submit" disabled={loading}>
                  {loading ? "Loading..." : "Login"}
                </button>
              </form>
            )}

            {mode === "register" && (
              <form className="form" onSubmit={handleRegister}>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full name"
                  value={registerForm.fullName}
                  onChange={handleRegisterChange}
                  required
                />

                <input
                  type="text"
                  name="phone"
                  placeholder="Phone"
                  value={registerForm.phone}
                  onChange={handleRegisterChange}
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={registerForm.email}
                  onChange={handleRegisterChange}
                  required
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={registerForm.password}
                  onChange={handleRegisterChange}
                  required
                />

                <button type="submit" disabled={loading}>
                  {loading ? "Loading..." : "Register"}
                </button>
              </form>
            )}
          </>
        )}

        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}

export default App;