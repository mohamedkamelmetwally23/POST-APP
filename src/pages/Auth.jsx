import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
export default function Auth({ setUser }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const isRegister = mode === "register";
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  }
  function switchMode(newMode) {
    setMode(newMode);
    setFormData({
      name: "",
      email: "",
      password: "",
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isRegister && !formData.name) {
      toast.error("Please enter your name");
      return;
    }

    if (!formData.email || !formData.password) {
      toast.error("Please enter your email and password");
      return;
    }

    try {
      if (isRegister) {
        const response = await axios.post("http://localhost:5000/register", {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        });

        const loggedUser = {
          id: response.data.user.id,
          name: response.data.user.name,
          email: response.data.user.email,
        };

        localStorage.setItem("user", JSON.stringify(loggedUser));
        localStorage.setItem("token", response.data.accessToken);
        setUser(loggedUser);
        toast.success("Account created successfully");
        navigate("/");
      } else {
        const response = await axios.post("http://localhost:5000/login", {
          email: formData.email,
          password: formData.password,
        });

        const loggedUser = {
          id: response.data.user.id,
          name: response.data.user.name,
          email: response.data.user.email,
        };

        localStorage.setItem("user", JSON.stringify(loggedUser));
        localStorage.setItem("token", response.data.accessToken);
        setUser(loggedUser);
        toast.success(`Welcome back, ${loggedUser.name}`);
        navigate("/");
      }
    } catch (error) {
      console.log(error);

      if (isRegister) {
        toast.error("Register failed. Email may already exist");
      } else {
        toast.error("Invalid email or password");
      }
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-gray-50 to-indigo-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-200">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            {isRegister ? "Create Account" : "Login"}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {isRegister
              ? "Create a new account to add and manage your posts"
              : "Login to continue to your account"}
          </p>
        </div>

        <div className="mb-6 grid grid-cols-2 rounded-xl bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => switchMode("login")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              mode === "login"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => switchMode("register")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              mode === "register"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {isRegister && (
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                placeholder="Enter your name"
              />
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              placeholder="example@email.com"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
          >
            {isRegister ? "Register" : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}