import React from "react";

const Card = (props) => {
  return (
    <div className="rounded-2xl overflow-hidden shadow-xl bg-white hover:scale-105 transition duration-300">
      
      <div
        className="h-56 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${props.image})` }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="p-5">
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          {props.title}
        </h2>

        <p className="text-gray-600 mb-4">
          {props.description}
        </p>

        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg w-full">
          View All
        </button>
      </div>
    </div>
  );
};

export default Card;