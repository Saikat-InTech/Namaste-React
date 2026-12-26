import { Link } from "react-router-dom";

const ResCard = ({ name, slug }) => {
  return (
    <Link to={`/restaurant/${slug}`}>
      <div>
        <h1>Hello {name}</h1>
      </div>
    </Link>
  );
};

export default ResCard;
