import React from "react";
import Card from "./Card";
import cardsData from "./cardsData";

const CardsSection = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Cards Section
      </h1>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
        {cardsData.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            description={item.description}
            image={item.image}
          />
        ))}
      </div>

    </div>
  );
};

export default CardsSection;  