import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
export default function MovieDetails() {
  const { id } = useParams();

  const [Details, setDetails] = useState([]);
  useEffect(() => {
    async function details() {
      try {
        const token =
          "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3NDdmOWZmZGU1YmYyMDJlYjE3ODBiNmU3YjdkNDU3OCIsIm5iZiI6MTc5NzUyOTY2Mi4yMTYsInN1YiI6IjZiMjQyMDNlYWU4MTQ1OTUyOTI0NTFjMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.0vxVg4ZQSbczeCS8poIN1uwxs2v9lMhatGpFnlguUAY";
        const { data } = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        console.log(data);
        setDetails(data);
      } catch (error) {
        console.log(error);
      }
    }
    details();
  }, [id]);
  return (
    <>
      <main>
        <section
          className="movie-hero"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/w500/${Details.backdrop_path})`,
          }}
        >
          <div className="container py-5">
            <div className="row g-4 g-lg-5 align-items-center">
              <div className="col-8 col-sm-6 col-md-4 col-lg-3 mx-auto mx-md-0">
                <img
                  src={`https://image.tmdb.org/t/p/w500/${Details.poster_path}`}
                  alt=""
                  className="img-fluid movie-poster"
                />
              </div>

              <div className="col-md-8 col-lg-9 text-center text-md-start">
                <h1 className="display-4 fw-bold mb-2 text-light">
                  {Details.title}
                  <span className="fw-light text-white">
                    ({new Date(Details.release_date).getFullYear()})
                  </span>
                </h1>
                <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-md-start mb-4">
                  <span className="badge  rounded-pill px-1 py-2 rounded-pill bg-danger ">
                    {Details.runtime
                      ? `${Math.trunc(Details.runtime / 60)}h ${Details.runtime % 60}m`
                      : ""}
                  </span>
                </div>
                <div className="d-flex align-items-center gap-3 justify-content-center justify-content-md-start mb-4">
                  <div className="score" role="img" aria-label="">
                    <span>{Details.vote_average?.toFixed(1)}</span>
                  </div>
                  <div className="">
                    <div className="">
                      <p className="text-light m-0">User Score</p>
                    </div>
                    <span>{Details.vote_count}</span>
                    <span> votes</span>
                  </div>
                </div>
                <div className="">
                  <h2 className="heading text-light display-6 fw-bold">
                    Overview
                  </h2>
                  <p className="text-white ">{Details.overview}</p>
                </div>
                <div className="mt-4  d-flex gap-3 ">
                  <Link
                    to={Details.homepage}
                    className="py-2 px-3 border border-danger text-black rounded-3 bg-danger text-decoration-none "
                  >
                    Watch now
                  </Link>
                  <Link
                    to={`http://www.imdb.com/title/${Details.imdb_id}`}
                    className="py-2 px-3 border border-danger  rounded-3 bottom-two text-decoration-none"
                  >
                    View on IMDb
                  </Link>
                  <Link></Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="container py-5">
          <h2 className="mb-4 h4 address-two">Details</h2>
          <div className="row row-cols-2 row-cols-lg-4 g-3 mb-5">
            <div className="col mt-3">
              <div className="card h-100 movie-card overflow-hidden">
                <div className="card-body p-3 ">
                  <p className="small text-uppercase movie-muted fw-normal m-0 text-secondary">
                    Status
                  </p>
                  <p className="mb-0 fw-semibold text-light">
                    {Details.status}
                  </p>
                </div>
              </div>
            </div>
            <div className="col mt-3">
              <div className="card h-100 movie-card overflow-hidden">
                <div className="card-body p-3 ">
                  <p className="small text-uppercase movie-muted fw-normal m-0 text-secondary">
                    Release date
                  </p>
                  <p className="mb-0 fw-semibold text-light">
                    {new Date(Details.release_date).toLocaleDateString([], {
                      month: "long",
                      day: "2-digit",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>
            <div className="col mt-3">
              <div className="card h-100 movie-card overflow-hidden">
                <div className="card-body p-3 ">
                  <p className="small text-uppercase movie-muted fw-normal m-0 text-secondary">
                    Runtime
                  </p>
                  <p className="mb-0 fw-semibold text-light">
                    {Details.runtime
                      ? `${Math.trunc(Details.runtime / 60)}h ${Details.runtime % 60}m`
                      : ""}
                  </p>
                </div>
              </div>
            </div>
            <div className="col mt-3">
              <div className="card h-100 movie-card overflow-hidden">
                <div className="card-body p-3 ">
                  <p className="small text-uppercase movie-muted fw-normal m-0 text-secondary">
                    Original title
                  </p>
                  <p className="mb-0 fw-semibold text-light">
                    {Details.original_title}
                  </p>
                </div>
              </div>
            </div>
            <div className="col mt-3">
              <div className="card h-100 movie-card overflow-hidden">
                <div className="card-body p-3 ">
                  <p className="small text-uppercase movie-muted fw-normal m-0 text-secondary">
                    Languages
                  </p>
                  <p className="mb-0 fw-semibold text-light">
                    {Details.original_language}
                  </p>
                </div>
              </div>
            </div>
            <div className="col mt-3">
              <div className="card h-100 movie-card overflow-hidden">
                <div className="card-body p-3 ">
                  <p className="small text-uppercase movie-muted fw-normal m-0 text-secondary">
                    Countries
                  </p>
                  <p className="mb-0 fw-semibold text-light">
                    {Details.origin_country}
                  </p>
                </div>
              </div>
            </div>
            <div className="col mt-3">
              <div className="card h-100 movie-card overflow-hidden">
                <div className="card-body p-3 ">
                  <p className="small text-uppercase movie-muted fw-normal m-0 text-secondary">
                    Budget
                  </p>
                  <p className="mb-0 fw-semibold text-light">
                    {Details.budget}
                  </p>
                </div>
              </div>
            </div>
            <div className="col mt-3">
              <div className="card h-100 movie-card overflow-hidden">
                <div className="card-body p-3 ">
                  <p className="small text-uppercase movie-muted fw-normal m-0 text-secondary">
                    Revenue
                  </p>
                  <p className="mb-0 fw-semibold text-light">
                    {Details.revenue}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="">
            <h2 className="mb-4 h4 address-two">Production</h2>
            <div className="d-flex">
              <div className="border border-secondary rounded-3 card-footer">
                <div className="card-body d-flex align-items-center gap-3 p-3">
                  <span className="movie-logo-letter">G</span>
                  <div className="">
                    <span className="fw-semibold m-0 text-light">
                      Fox 2000 Pictures
                    </span>
                    <p className="text-secondary m-0">
                      {Details.origin_country}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
