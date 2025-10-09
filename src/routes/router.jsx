import {createBrowserRouter} from "react-router-dom";
import Error from "../components/Error";
import HomeLayout from "../layouts/HomeLayout";
import AddMovies from "../pages/AddMovies";
import Faq from "../components/faq";
import MovieDetails from "../pages/MovieDetails";
import UpdateMovie from "../pages/UpdateMovie";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout></HomeLayout>,
        loader: () => fetch('http://localhost:4000/movie')
    },
    {
        path: "/addMovies",
        element: <AddMovies></AddMovies>
    },
    {
        path: "/movieDetails/:id",
        element: <MovieDetails></MovieDetails>,
        loader: ({params}) => fetch(`http://localhost:4000/movie/${params.id}`)
    },
    {
        path: "/updateMovie/:id",
        element: <UpdateMovie></UpdateMovie>,
        loader: ({params}) => fetch(`http://localhost:4000/movie/${params.id}`)
    },
    {
        path: "/faq",
        element: <Faq></Faq>
    },


    {
        path: "*",
        element: <Error></Error>
    }
]);

export default router;