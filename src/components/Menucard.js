import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { mock_data } from "../util/mock_data";

const Menucard = () => {
  const { resid } = useParams();
  const { state } = useLocation();
  const [menu, setMenu] = useState(null);

  useEffect(() => {
    setMenu(mock_data.card.card);
  }, []);

  if (!menu) return <p>Loading menu...</p>;

  return (
    <div>
      <h1>{state?.restaurantName || `Restaurant ${resid}`}</h1>
      <h2>{menu["@type"]}</h2>
      <h3>{menu.title}</h3>
      <ul>
        {menu.itemCards?.map(({ card }) => {
          const item = card.info;
          const price = item.finalPrice ?? item.price;

          return (
            <li key={item.id}>
              {item.name} - ₹{price / 100}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
export default Menucard;
