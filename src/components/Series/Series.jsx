import { Outlet,NavLink } from "react-router";
export default function Series() {
  return (
    <>
      <div className="container mt-4">
        <div className="row">
          <aside className="col-lg-3 mb-4">
        <div className="p-3 rounded-3 bg-light bg-opacity-75  ">  <h5 className="mb-4 text-danger">Categories</h5>
          <ul className="list-unstyled text-dark fw-bold"><li><NavLink to={"popular"} className="nav-link">Popular Series</NavLink></li>
          <li><NavLink className="nav-link" to={"topRating"}>Top Rating Series</NavLink></li>
          <li><NavLink className="nav-link" to={"onAir"}>On The Air</NavLink></li></ul></div>
          </aside>
            <div className="col-lg-9">
               <Outlet />
            </div>
        </div>
      </div>

     
    </>
  );
}
