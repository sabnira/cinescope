import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../provider/AuthContext";
import { CgProfile } from "react-icons/cg";

const Navbar = () => {

    const { user, logOut } = useContext(AuthContext);

    const links = <>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/allMovies">All Movies</NavLink>

        {user && <NavLink to="/addMovies">Add Movies</NavLink>}
        {user && <NavLink to="/favoriteMovie">My Favorites</NavLink>}
        
        <NavLink to="/aboutUs">About Us</NavLink>
    </>

    return (
        <div className="navbar w-11/12 mx-auto py-8 bg-black">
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

                <a className="font-merienda text-2xl md:text-4xl font-bold text-[#e50914]">CineScope</a>

            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 space-x-4 text-lg">
                    {links}
                </ul>
            </div>
            <div className="navbar-end space-x-2 text-lg">
                {
                    user ?
                        <>
                            <div className="tooltip tooltip-left" data-tip={user && user?.displayName}>
                                
                                <div className="w-10 h-10 rounded-3xl overflow-hidden">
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

                            <button onClick={logOut} className="btn bg-[#e50914] ml-2">Logout</button>
                        </>
                        :
                        <>
                            <NavLink to="/login" className="btn bg-[#e50914]">Login</NavLink>
                            <NavLink to="/register" className="btn bg-[#e50914]">Register</NavLink>
                        </>
                }

            </div>
        </div>
    );
};

export default Navbar;