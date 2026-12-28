import { useEffect, useState, Fragment } from "react";

import axios from "axios";
import Card from "../Card/Card";
export default function Movies() {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    async function allData() {
      try {
        const token =
          "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3NDdmOWZmZGU1YmYyMDJlYjE3ODBiNmU3YjdkNDU3OCIsIm5iZiI6MTc5NzUyOTY2Mi4yMTYsInN1YiI6IjZiMjQyMDNlYWU4MTQ1OTUyOTI0NTFjMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.0vxVg4ZQSbczeCS8poIN1uwxs2v9lMhatGpFnlguUAY";
        const { data } = await axios.get(
          "https://api.themoviedb.org/3/trending/all/day",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setMovies(data.results);
      } catch (error) {
        console.log(error);
      }
    }
    allData();
  }, []);
  return (
    <>
      <div className="container">
        <div className="row">
          {movies.map((product) => {
            return (
              <Fragment key={product.id}>
                <div className="col-md-3">
                  <Card product={product} />
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>
    </>
  );
}
