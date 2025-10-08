import { useLoaderData } from "react-router-dom";
import Navbar from "../components/Navbar";

import { BiCategory } from "react-icons/bi";
import { MdAccessTime } from "react-icons/md";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { MdFavorite } from "react-icons/md";
import { MdDeleteForever } from "react-icons/md";
import { GrUpdate } from "react-icons/gr";


const MovieDetails = () => {

    const movie = useLoaderData();

    const { poster, title, genre, duration, releaseYear, rating, summary } = movie;

    return (
        <div className="bg-black pb-20">
            <Navbar></Navbar>

            <div className="card bg-base-100 flex flex-row md:w-5xl mx-auto p-6">
                <figure className="h-[600px] w-1/2">
                    <img
                        className="w-full object-cover"
                        src={poster}
                        alt="movies" />
                </figure>
                <div className="card-body w-1/2">
                    <h2 className="card-title text-3xl pb-2">{title}</h2>

                    <h4 className="text-lg py-4">{summary}</h4>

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


                    <div className="card-actions pt-6">
                        <div className="w-full grid grid-cols-2 gap-4">

                            <button className="btn text-lg bg-gray-300 text-black hover:bg-[#e50914] hover:text-white col-span-1 "><MdDeleteForever /> Delete Movie</button>
                            
                            <button className="btn text-lg col-span-1  bg-gray-300 text-black hover:bg-[#e50914] hover:text-white"><MdFavorite /> Add to Favorite</button>
                        </div>

                        <button className="w-full btn text-lg bg-gray-300 text-black hover:bg-[#e50914] hover:text-white"><GrUpdate /> Update Movie</button>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;