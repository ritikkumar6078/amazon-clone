import React from "react";

function Navbar({ cartCount }) {
  return (
    <div className="amazon-navbar">
      <div className="logo">
        <h2>amazon.in</h2>
      </div>

      <input
        type="text"
        placeholder="Search Amazon.in"
        className="search-box"
      />

      <div className="nav-links">
        <span>Hello, Sign In</span>
        <span>Returns & Orders</span>
        <span>Cart ({cartCount})</span>
      </div>
    </div>
  );
}

export default Navbar;