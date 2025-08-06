import React from 'react';
import './Catagory.css';

const Carder = ({users}) => {
    const {name,img}=users;
    return (
<div className="container touch antialiased bg-gray-200 text-gray-900 font-sans p-5 mx-auto">
    <div className="flex flex-wrap -mx-4">
      <div className="w-full man p-4">
        <a href="" className="c-card block bg-white shadow-md hover:shadow-xl rounded-lg overflow-hidden">
        <div className="relative pb-48 overflow-hidden">
          <img className="absolute inset-0 h-full w-full object-cover" src={img} alt=""/>
        </div>
        <div className="p-4">
          {/* <h2 className="mt-2 mb-2  font-bold">{name}</h2> */}
        </div>
      </a>
      </div>
    </div>
  </div>
    );
};


export default Carder;