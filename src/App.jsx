import "./App.css";
import Layout from "./components/Layout/Layout";
import Movies from "./components/Movies/Movies";
import { createBrowserRouter, RouterProvider } from "react-router";
import Series from "./components/Series/Series";
import Tv from "./components/Tv/Tv";
import Popular from "./components/Popular/Popular";
import TopRating from "./components/TopRating/TopRating";
import OnAir from "./components/OnAir/OnAir";
import MovieDetails from "./components/MovieDetails/MovieDetails";
import TvDetails from "./components/TvDetails/TvDetails";

function App() {
  const Routers = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        {
          path: "/movies",
          element: <Movies />,
        },
        { index: true, element: <Movies /> },
        { path: "/tv", element: <Tv /> },
        { path: "/movieDetails/:id", element: <MovieDetails /> },
        { path: "/tvDetails/:id", element: <TvDetails /> },
        {
          path: "/series",
          element: <Series />,
          children: [
            {
              path: "popular",
              element: <Popular />,
            },
            {
              index: true,
              element: <Popular />,
            },
            {
              path: "topRating",
              element: <TopRating />,
            },
            {
              path: "onAir",
              element: <OnAir />,
            },
          ],
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={Routers} />
    </>
  );
}

export default App;
