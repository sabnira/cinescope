import { useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../provider/AuthContext";
import { CgProfile } from "react-icons/cg";
import { FiSun } from "react-icons/fi";
import { FiMoon } from "react-icons/fi";

const Navbar = () => {

    const { user, logOut } = useContext(AuthContext);

    const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "black");


    useEffect(() => {
        document.querySelector("html").setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);


    const toggleTheme = () => {
        setTheme(theme === "fantasy" ? "black" : "fantasy");
    };


    const links = <>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/allMovies">All Movies</NavLink>

        {user && <NavLink to="/addMovies">Add Movies</NavLink>}
        {user && <NavLink to="/favoriteMovie">My Favorites</NavLink>}

        <NavLink to="/aboutUs">About Us</NavLink>
    </>

    return (

        <div className="navbar w-11/12 mx-auto py-8">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>

                <a className="font-merienda text-md md:text-4xl font-bold text-[#e50914]">CineScope</a>

            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 space-x-4 text-lg">
                    {links}
                </ul>
            </div>

            <div className="navbar-end space-x-2 text-lg">

                <label class="flex cursor-pointer gap-2 pr-2 items-center">
                    <FiMoon />

                    <input
                        type="checkbox"
                        onChange={toggleTheme}
                        checked={theme === "fantasy"}
                        class="toggle theme-controller rounded-full before:rounded-full" />

                    <FiSun />
                </label>

                {
                    user ?
                        <>
                            <div className="tooltip tooltip-left" data-tip={user && user?.displayName}>

                                <div className="w-5 h-5 md:w-10 md:h-10 rounded-3xl overflow-hidden">
                                    {user?.photoURL ? (
                                        <img
                                            className="w-full h-full object-cover"
                                            src={user.photoURL}
                                            alt="User Profile"
                                        />
                                    ) : (
                                        <CgProfile className="w-full h-full text-gray-400" />
                                    )}
                                </div>
                            </div>

                            <button onClick={logOut} className="btn btn-xs md:btn-md text-white bg-[#e50914] ml-2">Logout</button>
                        </>
                        :
                        <>
                            <NavLink to="/login" className="btn btn-xs md:btn-md text-white bg-[#e50914]">Login</NavLink>
                            <NavLink to="/register" className="btn btn-xs md:btn-md text-white bg-[#e50914]">Register</NavLink>
                        </>
                }

            </div>
        </div >

    );
};

export default Navbar;