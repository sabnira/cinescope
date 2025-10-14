import { NavLink, useLoaderData, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

import { BiCategory } from "react-icons/bi";
import { MdAccessTime } from "react-icons/md";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { MdFavorite } from "react-icons/md";
import { MdDeleteForever } from "react-icons/md";
import { GrUpdate } from "react-icons/gr";
import Swal from "sweetalert2";
import { useContext } from "react";
import { AuthContext } from "../provider/AuthContext";
import { Rating } from "react-simple-star-rating";
import Footer from "../components/Footer";


const MovieDetails = () => {

    const { user } = useContext(AuthContext);

    const movie = useLoaderData();
    const navigate = useNavigate();

    const { _id, poster, title, genre, duration, releaseYear, rating, summary } = movie;

    const handleDelete = _id => {
        console.log(_id);

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {

                fetch(`https://cinescope-server.vercel.app/movie/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data);
                        if (data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Movie has been deleted.",
                                icon: "success"
                            })
                                .then(() => {
                                    navigate("/");
                                });
                        }
                    })
            }
        });
    }

    const handleAddFavorite = () => {

        const favoriteMovie = {
            movieId: _id, userEmail: user.email, title, poster, genre, duration, releaseYear, rating, summary
        };

        fetch('https://cinescope-server.vercel.app/favoriteMovie', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(favoriteMovie)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.insertedId) {
                    Swal.fire({
                        title: 'Added!!',
                        text: 'Favorite Movie Added Successfully',
                        icon: "success",
                    });
                } else if (data.message === 'Movie already in favorites') {
                    Swal.fire({
                        title: 'Already Added',
                        text: 'This movie is already in your favorites list.',
                        icon: 'info'
                    });
                }
            })
    }

    return (
        <div className="font-sourceSans">

            <div className="bg-base-200">
                <Navbar></Navbar>
            </div>

            <div className="card bg-base-200 grid grid-cols-1 md:grid-cols-2 md:w-5xl mx-auto p-6 my-20 rounded-none">

                <figure className="h-[600px]">
                    <img
                        className="w-full object-cover"
                        src={poster}
                        alt="movies" />
                </figure>

                <div className="card-body">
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

                    <div className="flex gap-2 items-center">
                        <h4>Rating: </h4>
                        <Rating
                            readonly
                            initialValue={rating}
                            size={22}
                            fillColor="#facc15"
                            emptyColor="#d1d5db"
                        />
                    </div>


                    <div className="card-actions pt-6">
                        <div className="w-full grid grid-cols-2 gap-4">

                            <button onClick={() => handleDelete(_id)} className="btn text-md md:text-lg bg-gray-300 text-black hover:bg-[#e50914] hover:text-white col-span-1 "><MdDeleteForever /> Delete Movie</button>

                            <button onClick={() => handleAddFavorite()} className="btn text-md md:text-lg col-span-1  bg-gray-300 text-black hover:bg-[#e50914] hover:text-white"><MdFavorite /> Add to Favorite</button>

                        </div>

                        <NavLink to={`/updateMovie/${_id}`} className="w-full btn text-md md:text-lg bg-gray-300 text-black hover:bg-[#e50914] hover:text-white"><GrUpdate /> Update Movie</NavLink>

                    </div>
                </div>

            </div>

            <Footer></Footer>
        </div>
    );
};

export default MovieDetails;