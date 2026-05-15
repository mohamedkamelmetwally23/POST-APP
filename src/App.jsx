import { Routes,Route } from 'react-router'
import './App.css'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import PostForm from './pages/PostForm.jsx'
import NavBar from './componats/NavBar.jsx'
import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

 export default function App() {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user"));
  });

  return (
    <>
      <NavBar user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/auth" element={<Auth setUser={setUser} />} />
        <Route path="/create-post" element={<PostForm user={user} />} />
        <Route path="/edit-post/:id" element={<PostForm user={user} />} />
      </Routes>
   <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </>
  )
}

