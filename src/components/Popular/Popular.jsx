import axios from "axios";
import { Fragment, useEffect, useState } from "react";
import Card from "../Card/Card";

export default function Popular() {
  const [Popular, setPopular] = useState([]);
  useEffect(() => {
    async function popular() {
      try {
        const token =
          "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3NDdmOWZmZGU1YmYyMDJlYjE3ODBiNmU3YjdkNDU3OCIsIm5iZiI6MTc5NzUyOTY2Mi4yMTYsInN1YiI6IjZiMjQyMDNlYWU4MTQ1OTUyOTI0NTFjMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.0vxVg4ZQSbczeCS8poIN1uwxs2v9lMhatGpFnlguUAY";
        const { data } = await axios.get(
          "https://api.themoviedb.org/3/tv/popular",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setPopular(data.results);
      } catch (error) {
        console.log(error);
      }
    }
    popular();
  }, []);
  return (
    <>
      <div className="container">
        <div className="row">
          {Popular.map((product) => {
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
