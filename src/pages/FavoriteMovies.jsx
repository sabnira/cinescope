import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthContext";
import Navbar from "../components/Navbar";
import { BiCategory } from "react-icons/bi";
import { MdAccessTime } from "react-icons/md";
import { FaRegCalendarAlt, FaStar } from "react-icons/fa";
import Swal from "sweetalert2";
import { Rating } from "react-simple-star-rating";
import Footer from "../components/Footer";

const FavoriteMovies = () => {
    const { user } = useContext(AuthContext);
    const [favorites, setFavorites] = useState([]);

    // Fetch favorites for logged-in user
    useEffect(() => {
        if (user?.email) {
            fetch(`https://cinescope-server.vercel.app/favoriteMovie?email=${user.email}`)
                .then((res) => res.json())
                .then((data) => setFavorites(data))
                .catch((error) => console.error("Error fetching favorites:", error));
        }
    }, [user]);


    const handleDeleteFavorite = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "This will remove the movie from your favorites list!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#e50914",
            cancelButtonColor: "#333",
            confirmButtonText: "Yes, Remove it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://cinescope-server.vercel.app/favoriteMovie/${id}`, {
                    method: "DELETE",
                })
                    .then((res) => res.json())
                    .then((data) => {
                        if (data.deletedCount > 0) {
                            Swal.fire("Removed!", "Movie removed from favorites.", "success");
                            // Remove from UI instantly
                            setFavorites(favorites.filter((fav) => fav._id !== id));
                        }
                    });
            }
        });
    };

    return (
        <div className="font-sourceSans">
            <Navbar />

            <div className="py-20 bg-base-200">
           
            <div className="w-11/12 mx-auto">

                <h2 className='md:text-4xl mb-10 pl-2 border-l-4 border-[#e50914]'>My Favorite Movies:</h2>

                {favorites.length === 0 ? (
                    <p className="text-center text-gray-400">No favorite movies yet.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                        {favorites.map((movie) => (
                            <div
                                key={movie._id}
                                className="card bg-base-100 shadow-md"
                            >
                                <figure className="h-[270px]">
                                    <img
                                        className="w-full h-full object-cover"
                                        src={movie.poster}
                                        alt={movie.title}
                                    />
                                </figure>
                                <div className="card-body p-4">
                                    <h2 className="card-title text-xl pb-2">{movie.title}</h2>

                                    <div className="flex gap-1 items-center text-sm">
                                        <BiCategory className="text-amber-400" />
                                        <p>Genre: {movie.genre}</p>
                                    </div>

                                    <div className="flex gap-1 items-center text-sm">
                                        <MdAccessTime className="text-blue-500" />
                                        <p>Duration: {movie.duration} minutes</p>
                                    </div>

                                    <div className="flex gap-1 items-center text-sm">
                                        <FaRegCalendarAlt className="text-green-500" />
                                        <p>Release Year: {movie.releaseYear}</p>
                                    </div>

                                    <div className="flex gap-2 items-center">
                                        <h4>Rating: </h4>
                                        <Rating
                                            readonly
                                            initialValue={movie.rating}
                                            size={22}
                                            fillColor="#facc15"
                                            emptyColor="#d1d5db"
                                        />
                                    </div>

                                    <div className="card-actions pt-4">
                                        <button
                                            onClick={() => handleDeleteFavorite(movie._id)}
                                            className="btn bg-[#e50914] text-white hover:bg-red-600 w-full"
                                        >
                                            Remove Favorites
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            
            </div>
            <Footer></Footer>
        </div>
    );
};

export default FavoriteMovies;
