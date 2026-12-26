import Navbar from "./components/header/Navbar";
import Home from "./components/Pages/Home";
import About from "./components/Pages/About";
import Dashboard from "./components/Pages/Dashboard";
import User from "./components/params/User";
import { Routes, Route } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/product/:id" element={<User/>}/>
      </Routes>
    </>
  );
}

export default App;
