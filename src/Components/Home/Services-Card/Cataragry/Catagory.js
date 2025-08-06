import React, { useEffect, useState } from 'react';
import Carder from './Carder';

const Catagory = () => {
    const [user , setUser] = useState([]);
    useEffect(()=>{
        fetch('Catagory.json')
        .then(res=>res.json())
        .then(data=>setUser(data));
    },[]);
    return (
        <div className='grid-cols-5 m-20 mb-50'>
            <h1 className='font-bold  text-5xl m-5'><span className='text-red-600'>Categories</span> </h1>
            <div className='grid lg:grid-cols-5  md:grid-cols-3 sm:grid-cols-1'>
                {
                    user.slice(0,10).map(users=><Carder
                    
                    users={users}
                    key={users.id}
                    
                    ></Carder>)
                }
            </div>
        </div>
    );
};

export default Catagory;