import Navbar from "../components/Navbar";


const AddMovies = () => {
    return (
        <div className="bg-black pb-15">
            <Navbar></Navbar>

            <div className="card bg-base-100 w-2xl mx-auto shadow-2xl">
                <div className="card-body">
                    <form className="form space-y-6 text-xl">

                        <div className="flex gap-4">
                            <div className="flex flex-col md:w-1/2">
                                <label className="label pb-2">Poster</label>
                                <input type="text" name="poster" className="input" placeholder="Poster URL" />
                            </div>

                            <div className="flex flex-col md:w-1/2">
                                <label className="label pb-2">Title</label>
                                <input type="text" name="title" className="input" placeholder="Movie Title" />
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex flex-col md:w-1/2">
                                <label className="label pb-2">Genre</label>
                                <select name="genre" className="select select-bordered" defaultValue="">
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

                            <div className="flex flex-col md:w-1/2">
                                <label className="label pb-2">Duration</label>
                                <input type="number" name="duration" className="input" placeholder="minutes"/>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex flex-col md:w-1/2">
                                <label className="label pb-2">Release Year</label>
                                <input type="number" name="releaseYear" className="input" placeholder="Year" />
                            </div>

                            <div className="flex flex-col md:w-1/2">
                                <label className="label pb-2">Rating</label>
                                <input type="number" name="rating" className="input" placeholder="Rating" />
                            </div>
                        </div>


                        <button className="btn bg-[#e50914] w-full mt-4">Add Movie</button>
                    </form>
                </div>
            </div>


        </div>
    );
};

export default AddMovies;