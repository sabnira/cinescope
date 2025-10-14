import Swal from "sweetalert2";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


const AddMovies = () => {

    const handleAddMovies = e => {
        e.preventDefault();

        const form = e.target;

        const poster = form.poster.value;
        const title = form.title.value;
        const genre = form.genre.value;
        const duration = form.duration.value;
        const releaseYear = form.releaseYear.value;
        const rating = form.rating.value;
        const summary = form.summary.value;

        const newMovie = { poster, title, genre, duration, releaseYear, rating, summary };

        console.log(newMovie);

        //send data to the server
        fetch('https://cinescope-server.vercel.app/movie', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newMovie)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.insertedId) {
                    Swal.fire({
                        title: 'Congrates!',
                        text: 'Movie Added Successfully',
                        icon: "success",
                        draggable: true
                    });
                }
            })

    }

    return (
        <div className="font-sourceSans">

            <div className="bg-base-200">
                <Navbar></Navbar>
            </div>

            <div className="card bg-base-200 p-4 mx-2 md:w-2xl md:mx-auto my-20 rounded-none">
                <div className="card-body">
                    <form onSubmit={handleAddMovies} className="form space-y-6 text-xl">

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col">
                                <label className="label pb-2">Poster</label>
                                <input type="text" name="poster" className="input" placeholder="Poster URL" required/>
                            </div>

                            <div className="flex flex-col">
                                <label className="label pb-2">Title</label>
                                <input type="text" name="title" className="input" placeholder="Movie Title" required/>
                            </div>
                        </div>

                        <div className="grid grid-cols-2  gap-4">
                            <div className="flex flex-col">
                                <label className="label pb-2">Genre</label>
                                <select name="genre" className="select select-bordered" defaultValue="" required>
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
                                <input type="number" name="duration" className="input" placeholder="minutes" required />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col">
                                <label className="label pb-2">Release Year</label>
                                <input type="number" name="releaseYear" className="input" placeholder="Year" required/>
                            </div>

                            <div className="flex flex-col">
                                <label className="label pb-2">Rating</label>
                                <input type="number" name="rating" className="input" placeholder="Rating" required />
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <label className="label pb-2">Summary</label>
                            <textarea type="text" name="summary" className="textarea textarea-bordered w-full" placeholder="Write a short summary" cols="30" rows="3" required/>
                        </div>


                        <button className="btn text-white bg-[#e50914] w-full mt-4">Add Movie</button>
                    </form>
                </div>
            </div>

            <Footer></Footer>
        </div>
    );
};

export default AddMovies;