import { BiCategory } from "react-icons/bi";
import { MdAccessTime } from "react-icons/md";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaStar } from "react-icons/fa";

const MovieCard = () => {
    return (
        <div className="card bg-base-100 w-96 shadow-sm">
            <figure className="h-[300px]">
                <img
                    className="w-full object-cover"
                    src="https://i.ibb.co.com/LhnhwdQq/ode14q7-Wt-Dug-FDp78fo9l-Csmay9.webp"
                    alt="movies" />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-2xl pb-2">Venom</h2>
                <div className="flex gap-1 items-center text-lg">
                    <BiCategory className="text-amber-400"/>
                    <p>Genre: Thriler</p>
                </div>

                <div className="flex gap-1 items-center text-lg">
                    <MdAccessTime className="text-blue-500"/>
                    <p>Duration: 122 minutes</p>
                </div>

                <div className="flex gap-1 items-center text-lg">
                    <FaRegCalendarAlt  className="text-green-500"/>
                    <p>Release Year: 2014</p>
                </div>

                <div className="flex gap-1 items-center text-lg">
                    <FaStar className="text-orange-500"/>
                    <p>Rating: 4.5</p>
                </div>
               
                
                <div className="card-actions pt-2">
                    <button className="btn text-lg bg-[#e50914]">See Details</button>
                </div>
            </div>
        </div>
    );
};

export default MovieCard;