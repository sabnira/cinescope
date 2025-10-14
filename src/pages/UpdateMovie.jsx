import Swal from "sweetalert2";
import Navbar from "../components/Navbar";
import { NavLink, useLoaderData, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Rating } from "react-simple-star-rating";
import Footer from "../components/Footer";

const UpdateMovie = () => {

    const movie = useLoaderData();
    const navigate = useNavigate();

    const { _id, poster, title, genre, duration, releaseYear, rating: initialRating, summary } = movie;

    const [ratingValue, setRatingValue] = useState(Number(initialRating) || 0);

    const handleRating = (rate) => {
        setRatingValue(rate);
    };



    const handleUpdateMovie = e => {
        e.preventDefault();

        const form = e.target;

        const poster = form.poster.value;
        const title = form.title.value;
        const genre = form.genre.value;
        const duration = form.duration.value;
        const releaseYear = form.releaseYear.value;
        const rating = ratingValue;
        const summary = form.summary.value;

        const updatedMovie = { poster, title, genre, duration, releaseYear, rating, summary };

        console.log(updatedMovie);

        //send data to the server
        fetch(`https://cinescope-server.vercel.app/movie/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedMovie)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.modifiedCount > 0) {
                    Swal.fire({
                        title: 'Congrates!',
                        text: 'Movie Updated Successfully',
                        icon: "success",
                    })
                        .then(() => {
                            navigate(`/movieDetails/${_id}`);
                        });
                }

            })

    }

    return (
        <div className="font-sourceSans">

             <div className="bg-base-200">
                <Navbar></Navbar>
            </div>

            <div className="card bg-base-200 mx-2 md:w-2xl md:mx-auto my-20 rounded-none">
                <div className="card-body">
                    <form onSubmit={handleUpdateMovie} className="form space-y-6 text-xl">

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col">
                                <label className="label pb-2">Poster</label>
                                <input type="text" name="poster" defaultValue={poster} className="input" placeholder="Poster URL" required />
                            </div>

                            <div className="flex flex-col">
                                <label className="label pb-2">Title</label>
                                <input type="text" name="title" defaultValue={title} className="input" placeholder="Movie Title" required />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col">
                                <label className="label pb-2">Genre</label>
                                <select name="genre" defaultValue={genre} className="select select-bordered" required>
                                    <option value="" disabled>
                                        Select Genre
                                    </option>
                                    <option value="Action">Action</option>
                                    <option value="Drama">Drama</option>
                                    <option value="Comedy">Comedy</option>
                                    <option value="Thriller">Thriller</option>
                                    <option value="Romance">Romance</option>
                                    <option value="Horror">Horror</option>
                                </select>

                            </div>

                            <div className="flex flex-col">
                                <label className="label pb-2">Duration</label>
                                <input type="number" name="duration" defaultValue={duration} className="input" placeholder="minutes" required />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col">
                                <label className="label pb-2">Release Year</label>
                                <input type="number" name="releaseYear" defaultValue={releaseYear} className="input" placeholder="Year" required />
                            </div>

                            {/* Star Rating */}
                            <div className="flex flex-col">
                                <label className="label pb-2">Rating</label>
                                <div className="">
                                    <Rating
                                        onClick={handleRating}
                                        initialValue={ratingValue}
                                        size={25}
                                        fillColor="#facc15"
                                        emptyColor="#d1d5db"
                                        transition
                                    />
                                </div>
                            </div>

                        </div>

                        <div className="flex flex-col">
                            <label className="label pb-2">Summary</label>
                            <textarea type="text" name="summary" defaultValue={summary} className="textarea textarea-bordered w-full" placeholder="Write a short summary" cols="30" rows="3" required />
                        </div>


                        <button className="btn text-white bg-[#e50914] w-full mt-4">Update Movie</button>
                    </form>
                </div>
            </div>

            <Footer></Footer>
        </div>
    );
};

export default UpdateMovie;