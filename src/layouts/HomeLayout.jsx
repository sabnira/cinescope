import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import Footer from '../components/Footer';

const HomeLayout = () => {
    return (
        <div className='font-sourceSans bg-black'>
            <div className='w-11/12 mx-auto'> 
                <Navbar></Navbar>
            </div>
            <div className='max-w-6xl mx-auto'>
                <h2 className="text-4xl py-8">NEW ITEMS OF THIS SEASON:</h2>
                <Banner></Banner>
            </div>
            

            <Footer></Footer>
        </div>
    );
};

export default HomeLayout;