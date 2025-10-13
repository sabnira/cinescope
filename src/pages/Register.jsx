import { NavLink, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { FcGoogle } from "react-icons/fc";
import { useContext, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { AuthContext } from "../provider/AuthContext";
import Swal from "sweetalert2";
import Footer from "../components/Footer";


const Register = () => {

    const { setUser, createNewUser, googleLogin, updateUserProfile } = useContext(AuthContext)

    const [showPassword, setShowPassword] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const navigate = useNavigate();
    const location = useLocation();

    const handleSubmit = (e) => {
        e.preventDefault();

        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const photoUrl = form.photoUrl.value;
        const password = form.password.value;

        const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z]).{6,}$/;
        if (!passwordRegex.test(password)) {
            setErrorMessage('Password must be at least 6 characters long and contain both uppercase and lowercase letters.');
            return;
        }

        createNewUser(email, password)
            .then((result) => {
                const user = result.user;
                setUser(user);
                console.log(user);

                updateUserProfile({ displayName: name, photoURL: photoUrl })
                    .then(() => {
                        navigate("/");
                    })
                    .catch(err => {
                        console.log(err);
                    })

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
                console.log(errorMessage);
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
                console.log(errorMessage);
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
                    <h2 className="text-3xl mx-auto">Register in your Account</h2>
                    <form onSubmit={handleSubmit} className="form space-y-2 text-lg">

                        <label className="label">Name: </label>
                        <input type="text" name="name" className="input w-full" placeholder="Name" required />

                        <label className="label">Email: </label>
                        <input type="email" name="email" className="input w-full" placeholder="Email" required />

                        <label className="label">Photo URL: </label>
                        <input type="text" name="photoUrl" className="input w-full" placeholder="URL" required />

                        <label className="label">Password: </label>
                        <div className="input w-full flex">
                            <input type={showPassword ? 'text' : 'password'} name="password" placeholder="Password" required autoComplete="" />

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

                        <button className="btn w-full mt-4 text-white bg-[#e50914] text-lg">Sign up</button>
                    </form>

                    <div className="divider">or</div>

                    <button onClick={handleGoogleSignIn} className="btn w-full bg-white text-black text-lg mb-2">
                        Login with Google <FcGoogle className="text-2xl" /></button>

                    <p className="text-center text-lg">
                        Already Have An Account? <NavLink to="/login" className="text-orange-500 font-bold underline">Log in</NavLink>
                    </p>
                </div>
            </div>

            <Footer></Footer>
        </div>
    );
};

export default Register;