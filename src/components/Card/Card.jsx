import { Link } from "react-router";

export default function Card({ product }) {
  const { title, backdrop_path, overview, media_type, vote_average, id } =
    product;
  return (
    <>
      <Link to={`/movieDetails/${id}`} className="text-decoration-none">
        {" "}
        <div className="card border-danger overflow-hidden mt-4">
          <div className="card-parent">
            <img
              src={`https://image.tmdb.org/t/p/w500/${backdrop_path}`}
              className="card-img-top"
              alt={title}
            />
            <span className="icon-star">
              <i className="fa-solid fa-star"></i>
              {vote_average?.toFixed(1)}
            </span>
            <span className="patch-text"> {media_type}</span>
          </div>
          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{overview}</p>
          </div>
        </div>
      </Link>
    </>
  );
}
