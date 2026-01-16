import { createBrowserRouter, Outlet } from "react-router";
import { Box } from "@mui/material";
import Nav from "./partials/nav";
import Footer from "./partials/footer";
import home from "./routes/home";
import unknown from "./routes/unknown";

// Final wrapper connecting navbar and footer, and also another wrapper to ensure it displays correctly.
function NavFooterWrapper() {
    <Box class="flex flex-col justify-center items-center min-h-[100vh] m-0">
        <Nav/>
        <Outlet/>
        <Footer/>
    </Box>
}

function Router() {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <NavFooterWrapper/>,
            errorElement: <></>,
            // loader: TBA
            id: "root",
            children: [
                home,
                unknown
            ]
        }
    ])
}

export default Router;