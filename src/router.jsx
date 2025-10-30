import { createBrowserRouter } from "react-router-dom"
import Layout from "./pages/Layout";
import Home from "./pages/Home"
import LayoutItems from "./pages/LayoutItems";
import FormAddItem from "./pages/FormAddItem";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [{
            index: true,
            element: <Home />
        }, {
            path: "items",
            element: <LayoutItems />,
            children: [{
                path: "new", 
                element: <FormAddItem />
            }]
        }]
    }
])

export default router;