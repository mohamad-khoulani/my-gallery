import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/Gallery">
          معرضي
        </Link>
        <div className="navbar-nav ms-auto">
          <Link className="nav-link" to="/">
            الرئيسية
          </Link>
          <Link className="nav-link" to="/about">
            من نحن
          </Link>
          <Link className="nav-link" to="/contact">
            اتصل بنا
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
