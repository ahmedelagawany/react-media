import axios from "axios";
import { Fragment, useEffect, useState } from "react";
import Card from "../Card/Card";

export default function OnAir() {
  const [OnAir, setOnAir] = useState([]);
  useEffect(() => {
    async function OnAir() {
      try {
        const token =
          "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3NDdmOWZmZGU1YmYyMDJlYjE3ODBiNmU3YjdkNDU3OCIsIm5iZiI6MTc5NzUyOTY2Mi4yMTYsInN1YiI6IjZiMjQyMDNlYWU4MTQ1OTUyOTI0NTFjMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.0vxVg4ZQSbczeCS8poIN1uwxs2v9lMhatGpFnlguUAY";
        const { data } = await axios.get(
          "https://api.themoviedb.org/3/tv/on_the_air",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setOnAir(data.results);
      } catch (error) {
        console.log(error);
      }
    }
    OnAir();
  }, []);

  return (
    <>
      <div className="container">
        <div className="row">
          {OnAir.map((product) => {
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
