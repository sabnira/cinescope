import { NavLink } from "react-router-dom";
import Navbar from "../components/Navbar";
import { FcGoogle } from "react-icons/fc";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";


const Login = () => {

     const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        console.log(email, password);
    }

    return (
        <div className="font-sourceSans bg-black pb-20">
            <Navbar></Navbar>

            <div className="card bg-base-100 w-xl mx-auto shadow-2xl">
                <div className="card-body p-8">
                    <h2 className="text-3xl mx-auto">Log in your Account</h2>
                    <form onSubmit={handleSubmit} className="form space-y-2 text-lg">

                        <label className="label">Email: </label>
                        <input type="email" name="email" className="input w-full" placeholder="Email" required />

                        <label className="label">Password: </label>
                        <div className="input w-full flex">
                            <input type={showPassword ? 'text' : 'password'} name="password" placeholder="Password" required />

                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                type="button" className="btn btn-xs ">
                                {
                                    showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>
                                }
                            </button>
                        </div>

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