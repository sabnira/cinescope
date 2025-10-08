import { useLoaderData } from "react-router-dom";
import Navbar from "../components/Navbar";

import { BiCategory } from "react-icons/bi";
import { MdAccessTime } from "react-icons/md";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaStar } from "react-icons/fa";


const MovieDetails = () => {

    const movie = useLoaderData();

    const { poster, title, genre, duration, releaseYear, rating, summary } = movie;

    return (
        <div className="bg-black pb-20 pt-10">
            <Navbar></Navbar>

            <div className="card shadow-sm flex flex-row md:w-3xl mx-auto border-2 border-amber-400">
                <figure className="h-[520px] w-1/2">
                    <img
                        className="w-full object-cover"
                        src={poster}
                        alt="movies" />
                </figure>
                <div className="card-body w-1/2">
                    <h2 className="card-title text-2xl pb-2 mx-auto">{title}</h2>

                    <div className="flex gap-1 items-center text-lg">
                        <BiCategory className="text-amber-400" />
                        <p>{summary}</p>
                    </div>

                    <div className="flex gap-1 items-center text-lg">
                        <BiCategory className="text-amber-400" />
                        <p>Genre: {genre}</p>
                    </div>

                    <div className="flex gap-1 items-center text-lg">
                        <MdAccessTime className="text-blue-500" />
                        <p>Duration: {duration} minutes</p>
                    </div>

                    <div className="flex gap-1 items-center text-lg">
                        <FaRegCalendarAlt className="text-green-500" />
                        <p>Release Year: {releaseYear}</p>
                    </div>

                    <div className="flex gap-1 items-center text-lg">
                        <FaStar className="text-orange-500" />
                        <p>Rating: {rating}</p>
                    </div>


                    {/* <div className="card-actions pt-2">
                        <NavLink to="/movieDetails" className="btn text-lg bg-[#e50914]">See Details</NavLink>
                    </div> */}
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;