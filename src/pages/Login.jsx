import { NavLink } from "react-router-dom";
import Navbar from "../components/Navbar";
import { FcGoogle } from "react-icons/fc";


const Login = () => {
    return (
        <div className="font-sourceSans bg-black pb-20">
            <Navbar></Navbar>

            <div className="card bg-base-100 w-xl mx-auto shadow-2xl">
                <div className="card-body p-8">
                    <h2 className="text-3xl mx-auto">Log in your Account</h2>
                    <form className="form space-y-2 text-lg">

                        <label className="label">Email: </label>
                        <input type="email" name="email" className="input w-full" placeholder="Email" required/>

                        <label className="label">Password: </label>
                        <input type="password" name="password" className="input w-full" placeholder="Password" required/>

                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button className="btn w-full mt-4 bg-[#e50914] text-lg">Log in</button>

                        <div className="divider">or</div>

                        <button className="btn w-full bg-gray-200 text-black text-lg">
                            Login with Google <FcGoogle className="text-2xl" /></button>

                        <p className="text-center">
                            Don't Have An Account? <NavLink to="/register" className="text-orange-500 font-bold underline">Sign up</NavLink>
                        </p>
                    </form>
                </div>
            </div>


        </div>
    );
};

export default Login;