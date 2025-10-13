import {createBrowserRouter} from "react-router-dom";
import Error from "../components/Error";
import HomeLayout from "../layouts/HomeLayout";
import AddMovies from "../pages/AddMovies";
import MovieDetails from "../pages/MovieDetails";
import UpdateMovie from "../pages/UpdateMovie";
import FavoriteMovies from "../pages/FavoriteMovies";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRoute from "./PrivateRoute";
import AllMovies from "../pages/AllMovies";
import AboutUs from "../pages/AboutUs";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout></HomeLayout>,
        loader: () => fetch('http://localhost:4000/movie')
    },
    {
        path: "/addMovies",
        element: <PrivateRoute><AddMovies></AddMovies></PrivateRoute>
    },
    {
        path: "/movieDetails/:id",
        element: <PrivateRoute><MovieDetails></MovieDetails></PrivateRoute>,
        loader: ({params}) => fetch(`http://localhost:4000/movie/${params.id}`)
    },
    {
        path: "/updateMovie/:id",
        element: <PrivateRoute><UpdateMovie></UpdateMovie></PrivateRoute>,
        loader: ({params}) => fetch(`http://localhost:4000/movie/${params.id}`)
    },
    {
        path: "/favoriteMovie",
        element: <PrivateRoute><FavoriteMovies></FavoriteMovies></PrivateRoute>,
    },
    {
        path: "/allMovies",
        element: <AllMovies></AllMovies>,
        loader: () => fetch('http://localhost:4000/movie'),
    },
    {
        path: "/login",
        element: <Login></Login>
    },
    {
        path: "/register",
        element: <Register></Register>
    },
    {
        path: "/aboutUs",
        element: <AboutUs></AboutUs>
    },


    {
        path: "*",
        element: <Error></Error>
    }
]);

export default router;