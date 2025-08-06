import React from 'react';
import './Card.css';



const Card = ({users ,handleclick}) => {
    const {name,img,price,star}=users;
    return (
<div className="container touch antialiased bg-gray-200 text-gray-900 font-sans p-5 mx-auto">
    <div className="flex  flex-wrap -mx-4">
      <div className="w-full man p-4">
        <a href="" className="c-card block bg-white shadow-md hover:shadow-xl rounded-lg overflow-hidden">
        <div className="relative pb-48 overflow-hidden">
          <img className="absolute inset-0 h-full w-full object-cover" src={img} alt=""/>
        </div>
        <div className="p-4">
          <span className="inline-block px-2 py-1 leading-none bg-red-400 text-white  -800 rounded-full font-semibold uppercase tracking-wide text-xs">{star}% off</span>
          <h2 className="mt-2 mb-2  font-bold">{name}</h2>
          <div className="mt-3 flex items-center">
            <span className="text-sm font-semibold">ab</span>&nbsp;<span className="font-bold text-xl">{price}</span>&nbsp;<span className="text-sm font-semibold">€</span> 
          </div>
            
        </div>
        <div className="p-4 border-t border-b text-xs text-gray-700">
          <span className="flex items-center mb-1">
            <button className='btn btn-warning font-bold text-black'>Buy Now</button>
          </span>
        </div>
      </a>
      </div>
    </div>
  </div>
    );
};

export default Card;