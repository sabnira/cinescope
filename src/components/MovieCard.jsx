import { BiCategory } from "react-icons/bi";
import { MdAccessTime } from "react-icons/md";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const MovieCard = ({ movie, movies, setMovies}) => {

    const {_id, poster, title, genre, duration, releaseYear, rating } = movie;

    return (
        <div className="card bg-base-100 shadow-sm">
            <figure className="h-[290px]">
                <img
                    className="w-full object-cover"
                    src={poster}
                    alt="movies" />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-xl pb-2">{title}</h2>
                <div className="flex gap-1 items-center text-sm">
                    <BiCategory className="text-amber-400"/>
                    <p>Genre: {genre}</p>
                </div>

                <div className="flex gap-1 items-center text-sm">
                    <MdAccessTime className="text-blue-500"/>
                    <p>Duration: {duration} minutes</p>
                </div>

                <div className="flex gap-1 items-center text-sm">
                    <FaRegCalendarAlt  className="text-green-500"/>
                    <p>Release Year: {releaseYear}</p>
                </div>

                <div className="flex gap-1 items-center text-sm">
                    <FaStar className="text-orange-500"/>
                    <p>Rating: {rating}</p>
                </div>
               
                
                <div className="card-actions pt-2">
                    <NavLink to={`/movieDetails/${_id}`} className="btn bg-[#e50914]">See Details</NavLink>
                </div>
            </div>
        </div>
    );
};

export default MovieCard;