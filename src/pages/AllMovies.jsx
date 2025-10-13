import { useLoaderData } from "react-router-dom";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import { IoSearch } from "react-icons/io5";
import { useEffect, useState } from "react";
import Footer from "../components/Footer";

const AllMovies = () => {

    const loadedMovies = useLoaderData();

    const [movies, setMovies] = useState(loadedMovies);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch(`http://localhost:4000/movie?searchParams=${search}`)
            .then((res) => res.json())
            .then((data) => {
                setMovies(data);
            })
    }, [search]);

    return (
        <div className="font-sourceSans bg-black pb-15">
            <Navbar></Navbar>

            <div className="w-10/12 md:w-4/12 mx-auto">
                <label className="input text-lg w-full">
                    <IoSearch className="opacity-60 text-xl" />
                    <input
                        onChange={(e) => setSearch(e.target.value)}
                        type="search" name="search" required placeholder="Search" />
                </label>
            </div>


            <div className="w-11/12 mx-auto py-10">
                <h2 className='md:text-4xl mb-10 pl-2 border-l-4 border-[#e50914]'>All Movies:</h2>

                <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8'>
                    {
                        movies.map(movie => <MovieCard
                            key={movie._id}
                            movie={movie}
                        ></MovieCard>)
                    }
                </div>

            </div>
            
            <Footer></Footer>
        </div>
    );
};

export default AllMovies;