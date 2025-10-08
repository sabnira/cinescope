import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import Footer from '../components/Footer';
import MovieCard from '../components/MovieCard';
import { useLoaderData } from 'react-router-dom';
import { useState } from 'react';

const HomeLayout = () => {

    const loadedMovies = useLoaderData();

    const [movies, setMovies] = useState(loadedMovies);

    return (
        <div className='font-sourceSans bg-black'>
            <div>
                <Navbar></Navbar>
            </div>

            <div className='w-9/12 mx-auto'>
                <h2 className="md:text-4xl py-8">NEW MOVIES OF THIS SEASON:</h2>
                <Banner></Banner>
            </div>

            <div className="w-11/12 mx-auto py-10">
                <h2 className='md:text-4xl mb-10 pl-2 border-l-4 border-[#e50914]'>Featured Movies:</h2>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
                {
                    movies.map(movie => <MovieCard
                    key={movie._id}
                    movie={movie}
                    movies={movies}
                    setMovies={setMovies}
                    ></MovieCard>)
                }
                </div>
            
            </div>

            <Footer></Footer>
        </div>
    );
};

export default HomeLayout;