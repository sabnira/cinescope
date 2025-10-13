import { NavLink } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import image from "../assets/camera_18996771.png"

const AboutUs = () => {
    return (
        <div className="font-sourceSans bg-black text-gray-300">
            <Navbar />

            {/* About Section */}
            <div className=" bg-base-200">
                <div className="w-10/12 mx-auto py-16">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

                        <div className="space-y-5">
                            <h2 className="text-4xl font-semibold text-white mb-8 border-l-4 border-[#e50914] pl-3">About Us</h2>
                            <p className="text-lg leading-relaxed">
                                Welcome to <span className="text-[#e50914] font-semibold">CineStream</span> —
                                your ultimate destination for streaming movies and TV shows. We
                                bring you a world of entertainment at your fingertips with
                                high-quality content, seamless streaming, and a user-friendly
                                experience.
                            </p>

                            <p className="text-lg leading-relaxed">
                                Our mission is to connect people through stories — from
                                blockbuster hits to indie gems. Whether you're into action,
                                romance, thrillers, or documentaries, CineStream ensures there’s
                                something for everyone.
                            </p>

                            <p className="text-lg leading-relaxed">
                                We’re constantly updating our library so you never run out of
                                great titles to watch. Join our growing community of movie lovers
                                and experience entertainment like never before.
                            </p>

                            <NavLink to="/allMovies" className="btn mt-4 bg-[#e50914] border-none text-white hover:bg-[#b00610]">
                                Explore Movies
                            </NavLink>
                        </div>

                        <div className="flex justify-center items-center">
                            <img
                                src={image}
                                alt="CineStream About"
                                className="rounded-2xl w-[50%] object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <Footer></Footer>
        </div>
    );
};

export default AboutUs;
