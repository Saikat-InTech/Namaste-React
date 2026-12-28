import { useState } from "react";
import { mock_data } from "../util/mock_data";
import PayNowButton from "./PayNowButton";

const Menucard = () => {
  const [show, setShow] = useState(null);

  const handleClick = (id) => {
    setShow((current) => (current === id ? null : id));
  };

  return (
    <div className="pt-10">
      {/* Heading */}
      <h1 className="text-3xl font-bold text-center mb-8">Our Menu</h1>

      {/* Accordion Container */}
      <div className="w-8/12 mx-auto">
        {mock_data.card.card.itemCards.map((e) => {
          const item = e.card.info;

          return (
            <div key={item.id} className="mb-4">
              {/* Accordion Header */}
              <div
                className="flex justify-between items-center bg-gray-200 p-4 rounded-lg cursor-pointer"
                onClick={() => handleClick(item.id)}>
                <span className="font-bold">{item.name}</span>
                <span>⬇️</span>
              </div>

              {/* Accordion Content */}
              {show === item.id && (
                <div className="bg-gray-100 p-4 rounded-b-lg">
                  <p>Price: ₹{item.price / 100}</p>
                  <PayNowButton amount={item.price} itemName={item.name} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Menucard;
