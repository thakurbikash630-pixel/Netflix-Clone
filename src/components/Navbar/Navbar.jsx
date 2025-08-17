import React, { useEffect, useRef } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.svg";
import { IoSearch } from "react-icons/io5"; // for search icon
import { FaRegBell } from "react-icons/fa6"; // for
import { FaUser } from "react-icons/fa";
import { FaCaretDown } from "react-icons/fa";
import { logout } from "../../firebase";

const Navbar = () => {
  const navRef = useRef();

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add("nav-dark");
      } else {
        navRef.current.classList.remove("nav-dark");
      }
    });
  }, []);
  return (
    <div ref={navRef} className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="" />
        <ul>
          <li>Home</li>
          <li>Tv Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by language</li>
        </ul>
      </div>
      <div className="navbar-right">
        <IoSearch className="icons" />
        <p>Children</p>
        <FaRegBell className="icons" />
        <div className="navbar-profile">
          <FaUser className="profile" />
          <FaCaretDown className="down" />
          <div className="dropdown">
            <p
              onClick={() => {
                logout();
              }}
            >
              Sign Out Of Netflix
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
