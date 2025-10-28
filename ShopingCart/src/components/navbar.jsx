import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const itemCount = useSelector((state) => state.cart); // ✅ inside component

  return (
    <>
      <div className="navbar">
        <h3>Navbar</h3>
        <div
          className="links"
          style={{ display: "flex", justifyContent: "space-around" }}
        >
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          <p>Counter: {itemCount.length}</p>
        </div>
      </div>
    </>
  );
};

export default Navbar;
