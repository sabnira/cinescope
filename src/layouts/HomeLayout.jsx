import React from 'react';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import Footer from '../components/Footer';

const HomeLayout = () => {
    return (
        <div>
            <div className='w-11/12 mx-auto'> 
                <Navbar></Navbar>
            </div>

            <Banner></Banner>

            <Footer></Footer>
        </div>
    );
};

export default HomeLayout;