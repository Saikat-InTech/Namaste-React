import { useEffect, useState } from "react";
import ResCard from "./ResCard";

const ResturantCardMenu = () => {
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Static URL
  const URL =
    "https://cors.io/?url=" +
    encodeURIComponent(
      "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=22.6179161&lng=88.4390412&restaurantId=38941&catalog_qa=undefined&submitAction=ENTER",
    );
  const fetchData = async () => {
    try {
      const response = await fetch(URL);
      if (!response.ok) throw new Error("HTTP error " + response.status);
      const data = await response.json();
      setMenu(data);
    } catch (err) {
      console.error("Fetch error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <p>Loading menu...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      {menu ?
        <ResCard menu={menu} />
      : <p>No menu available.</p>}
    </div>
  );
};

export default ResturantCardMenu;
