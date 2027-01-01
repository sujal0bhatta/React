import Navbar from "./components/header/Navbar";
// import Home from "./components/Pages/Home";
// import About from "./components/Pages/About";
// import Dashboard from "./components/Pages/Dashboard";
// import User from "./components/params/User";
// import Product from "./components/params/Product";
 import { Routes, Route } from "react-router-dom";
 import "./App.css";
import Admin from "./components/Admin/Admin";
import Orders from "./components/Admin/Orders";
import Products from "./components/Admin/Products";
import Users from "./components/Admin/Users";
import AdminHome from "./components/Admin/AdminHome";
import NotFound from "./components/Admin/NotFound";
function App() {
  return (
    /*
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/product/:id" element={<User/>}/>
        <Route path="*" element={<h1>404 Not Found</h1>} />
        <Route path="/products" element={<Product/>}/>
      </Routes> 
    </>*/
    <>
    
    <Routes>
      <Route path="/" element={<Admin />} >
      <Route index element={<AdminHome />} />
      <Route path="/admin/orders" element={<Orders />} />
      <Route path="/admin/products" element={<Products />} />
      <Route path="/admin/users" element={<Users />} />
    
      </Route>
        <Route path="*" element={<NotFound />} />
    </Routes>
        </>
  );
}

export default App;
