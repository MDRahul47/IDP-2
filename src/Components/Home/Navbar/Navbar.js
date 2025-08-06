import React from "react";
import { NavLink } from "react-router-dom";
import { BsSearch } from 'react-icons/bs';
import { AiOutlineShoppingCart } from 'react-icons/ai';
import { BsFillPersonFill } from 'react-icons/bs';
import './Navbar.css';


const Navbar = () => {
  return (
    <> 
<div className="navbar bg-base-300 sticky top-0 z-50">
    <a className="btn rounded-box btn-ghost mx-auto bg normal-case  text-xl">UrbanCart</a>
  <div className="navbar-end">
    <div className="dropdown mr-10">
      <label tabIndex="0" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
      </label>
      <ul tabIndex="0" className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100   w-30">
      <li className="mt-5"><NavLink to='/home'>Home</NavLink></li>
      <li className="mt-5"><NavLink to='/Request_Products'>Request Products</NavLink></li>
      <li className="mt-5"><NavLink to='/about'>About</NavLink></li>
      <li className="mt-5"><NavLink to='/login'>Login</NavLink></li>
      <li  className="mr-3 mt-5"><NavLink  to='/'> <BsSearch></BsSearch></NavLink></li>
                <li className="mr-3 mt-5"><NavLink to='/'><AiOutlineShoppingCart></AiOutlineShoppingCart></NavLink> <span  className="cart">0</span></li>
                <li className="mt-5"><NavLink to='/'><BsFillPersonFill></BsFillPersonFill></NavLink></li>
      {/* <li>{user ? <button onClick={logout} className="btn btn-ghost font-bold ">Sign Out</button> :<NavLink to='/login'>Login</NavLink>}</li> */}
      </ul>
    </div>
  </div>
        <div className="navbar-center border-box hidden lg:flex">
            <ul className="menu an menu-horizontal font-bold p-2 items-center  ">
                <li className="mr-3 hle"><NavLink  to='/home'  style={({ isActive }) =>
                        isActive
                            ? {
                                backgroundColor :"#FBBD23"
                            }
                            : {}
                    } >Home</NavLink></li>
                <li className="mr-3"><NavLink to='/Request_Products' style={({ isActive }) =>
                        isActive
                            ? {
                                backgroundColor :"#FBBD23"
                            }
                            : {}
                    } >Request Products</NavLink></li>
                <li className="mr-3"><NavLink to='/login' style={({ isActive }) =>
                        isActive
                            ? {
                                backgroundColor :"#FBBD23"
                            }
                            : {}
                    } >Login</NavLink></li>
                {/* <li>{user ? <button onClick={logout} className="btn btn-ghost font-bold">Sign Out</button> :<NavLink to='/login'>Login</NavLink>}</li> */}
                <li className="mr-3"><NavLink to='/about' style={({ isActive }) =>
                        isActive
                            ? {
                                backgroundColor :"#FBBD23"
                            }
                            : {}
                    } >About</NavLink></li>
                </ul>
         </div>
         <div className="navbar-end  hidden lg:flex">
            <ul className="menu menu-horizontal font-bold p-2 text-2xl items-center ">
                <li  className="mr-3"><NavLink to='/search'> <BsSearch></BsSearch></NavLink></li>
                <li className="mr-3"><NavLink to='/card'><AiOutlineShoppingCart></AiOutlineShoppingCart> <span className="cart">10</span></NavLink></li>
                <li><NavLink to='/person'><BsFillPersonFill></BsFillPersonFill></NavLink></li>
                </ul>
         </div>

</div>
</>
  );
};

export default Navbar;





        
          