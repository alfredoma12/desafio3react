import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
// import Home from "./views/Home.jsx";
// import Register from "./components/register";
// import Login from "./components/login";
import Cart from "./components/Cart.jsx";
import React from "react";

function App() {
  return (
    <div>
      <Navbar /> 
      
      {/* <Home /> */}
      {/* <Login /> */}
      {/* <Register /> */}
      <Cart />
      
      <Footer />
    </div>
  );
}

export default App;
