import React from 'react';
import Banner from '../Banner/Banner';
import Catagory from '../Services-Card/Cataragry/Catagory';
import Services from '../Services-Card/Services/Services';

const Home= () => {
    return (
        <div>
        <Banner></Banner>
        <Catagory></Catagory>
        <h1 className='font-bold  text-5xl pl-20'>Top <span className='text-red-600'>products</span> </h1>
        <Services></Services>
        {/* <Bags></Bags> */}

    </div>
    );
};

export default Home;