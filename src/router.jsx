import { createBrowserRouter } from "react-router-dom"
import Layout from "./pages/Layout";
import Home from "./pages/Home"
import LayoutItems from "./pages/LayoutItems";
import FormAddItem from "./pages/FormAddItem";
import AllItems from "./pages/AllItems";
import Item from "./pages/Item";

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
            children: [
                {
                    index: true,
                    element: <AllItems />
                },
                {
                    path: "new", 
                    element: <FormAddItem />
                },
                {
                    path: ":itemId", 
                    element: <Item />
                },{
                    path: ":itemId/edit",
                    element: <FormAddItem />
                }
            ]
        }]
    }
])

export default router;
