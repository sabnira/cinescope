import {createBrowserRouter} from "react-router-dom";
import Error from "../components/Error";
import HomeLayout from "../layouts/HomeLayout";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout></HomeLayout>,
    },
    {
        path: "*",
        element: <Error></Error>
    }
]);

export default router;