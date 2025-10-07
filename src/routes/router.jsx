import {createBrowserRouter} from "react-router-dom";
import Error from "../components/Error";
import HomeLayout from "../layouts/HomeLayout";
import AddMovies from "../pages/AddMovies";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout></HomeLayout>,
    },
    {
        path: "/addMovies",
        element: <AddMovies></AddMovies>
    },

    {
        path: "*",
        element: <Error></Error>
    }
]);

export default router;