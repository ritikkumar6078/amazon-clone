import { useState } from "react";

import Navbar from "./components/Navbar";
import MenuBar from "./components/MenuBar";
import ShopeSection from "./components/ShopeSection";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <>
      <Navbar cartCount={cartCount} />
      

      <MenuBar />

      <ShopeSection addToCart={addToCart} />

      <Footer />
    </>
  );
}

export default App;