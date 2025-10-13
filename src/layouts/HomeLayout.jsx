import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import Footer from '../components/Footer';
import MovieCard from '../components/MovieCard';
import { NavLink, useLoaderData } from 'react-router-dom';
import Plan from '../components/Plan';
import AboutUs from '../pages/AboutUs';
import Faq from '../components/Faq';


const HomeLayout = () => {

    const movies = useLoaderData();

    const topRatedMovies = [...movies]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5);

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

                <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8'>
                    {
                        topRatedMovies.map(movie => <MovieCard
                            key={movie._id}
                            movie={movie}
                        ></MovieCard>)
                    }
                </div>
            </div>
            <div className='text-center pb-24'>
                <NavLink to="/allMovies" className="btn px-12 mx-auto bg-white text-black">View All</NavLink>
            </div>
            
            <Plan></Plan>

            <Faq></Faq>

            <Footer></Footer>
        </div>
    );
};

export default HomeLayout;