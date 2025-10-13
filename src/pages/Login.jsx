import { NavLink, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { FcGoogle } from "react-icons/fc";
import { useContext, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { AuthContext } from "../provider/AuthContext";
import Swal from "sweetalert2";
import Footer from "../components/Footer";


const Login = () => {

    const { setUser, googleLogin, userLogin } = useContext(AuthContext)

    const [showPassword, setShowPassword] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const navigate = useNavigate();
    const location = useLocation();

    // console.log(location);
    // console.log(location.state);

    const handleSubmit = (e) => {

        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        // console.log(email, password);

        userLogin(email, password)
            .then((result) => {
                const user = result.user;
                setUser(user);
                console.log(user);
                Swal.fire({
                    title: "Sign up Successfully!",
                    icon: "success",
                })
                    .then(() => {
                        navigate(location?.state ? location.state : "/");
                    })
            })
            .catch((error) => {
                const errorMessage = error.message;
                setErrorMessage(errorMessage);
            })
    }

    const handleGoogleSignIn = () => {
        googleLogin()
            .then((result) => {
                const user = result.user;
                setUser(user);
                console.log(user);
                Swal.fire({
                    title: "Login Successfully!",
                    icon: "success",
                })
                    .then(() => {
                        navigate(location?.state ? location.state : "/");
                    })
            })
            .catch((error) => {
                const errorMessage = error.message;
                setErrorMessage(errorMessage);
            })
    }

    return (
        <div className="font-sourceSans">

            <div className="bg-base-200">
                <Navbar></Navbar>
            </div>

            <div className="card bg-base-200 mx-2 md:w-xl md:mx-auto my-20 rounded-none">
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

                        {
                            errorMessage && <p className="text-red-500">
                                {errorMessage}
                            </p>
                        }

                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button className="btn w-full mt-4 text-white bg-[#e50914] text-lg">Log in</button>
                    </form>

                    <div className="divider">or</div>

                    <button onClick={handleGoogleSignIn} className="btn w-full bg-white text-black text-lg mb-2">
                        Login with Google <FcGoogle className="text-2xl" /></button>

                    <p className="text-center text-lg">
                        Don't Have An Account? <NavLink to="/register" className="text-orange-500 font-bold underline">Sign up</NavLink>
                    </p>
                </div>
            </div>

            <Footer></Footer>
        </div>
    );
};

export default Login;