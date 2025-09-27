import React from "react";
import "./css/Header.css";

function Header() {
  return (
    <header className="header">
      <h1>My Blog</h1>
      <nav>
        <a href="#hero">Home</a>
        <a href="#blog">Blog</a>
        <a href="#footer">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
