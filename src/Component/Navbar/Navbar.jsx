import React from "react";
import { Link } from "react-router";

function Navbar() {
  return (
    <div className="navbar bg-base-100 shadow-sm z-50">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a>Item 1</a>
            </li>
            <li>
              <a>Parent</a>
              <ul className="p-2">
                <li>
                  <a>Submenu 1</a>
                </li>
                <li>
                  <a>Submenu 2</a>
                </li>
              </ul>
            </li>
            <li>
              <a>Item 3</a>
            </li>
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">Dental Art </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link to={'/'}>Home</Link>
          </li>
          <li className="relative group">
            <button className="w-full text-left">Services</button>

            <ul
              className="absolute hidden 
               group-hover:block 
               hover:block
               bg-black mt-8 shadow-lg p-2 
               w-60 rounded z-50 "
            >


 <li>
                <Link to={'/gap-filing'}>ফাঁকা দাঁতের চিকিৎসা</Link>
              </li>

              <li>
                <Link to={'skilling'}>স্কেলিং + পলিশিং</Link>
              </li>
              <li>
                <a href="">দাঁতের গর্তের ফিলিং</a>
              </li>
              <li>
                <a href="">রুট ক্যানেল চিকিৎসা</a>
              </li>
              <li>
                <a href="">ডেন্টাল ক্যাপ</a>
              </li>
              <li>
                <a href="">নতুন দাঁত লাগানো</a>
              </li>
              <li>
                <a href="">আঁকা-বাঁকা দাঁতের চিকিৎসা</a>
              </li>
              <li>
                <a href="">দাঁত তোলা</a>
              </li>
              <li>
                <a href="">বড়দের দাঁত তোলা</a>
              </li>
              <li>
                <a href="">বাচ্চাদের দাঁত তোলা</a>
              </li>
              <li>
                <a href="">ডেন্টাল ইমপ্ল্যান্ট</a>
              </li>
             
            </ul>
          </li>

          <li>
            <Link to={'/price_list'} >Price List</Link>
          </li>


       
          <li>
            <a>About Us</a>
          </li>

          <li>
            <a>Blog</a>
          </li>
          <li>
            <a>Contact Us </a>
          </li>

            <li>
            <a>Review</a>
          </li>

<li>
  <Link to={"ask_your_question"}>
  Ask Your Question
  </Link>
</li>


        </ul>
      </div>
      <div className="navbar-end">
        <a className="btn">Book An Appointment</a>
      </div>
    </div>
  );
}

export default Navbar;
