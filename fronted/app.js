import { lazy } from "react";
import ReactDOM from "react-dom/client";
import FoodPage from "./src/components/FoodPage";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Error from "./src/components/Error";
import Contact from "./src/components/Contact";
import Menucard from "./src/components/Menucard";
import ResturantCardMenu from "./src/components/ResturantCardMenu";
import CartPage from "./src/components/CartPage";
import AppLayout from "./src/components/AppLayout";
import { CartProvider } from "./src/context/CartContext";

const About = lazy(() => import("./src/components/About"));
const appRouter = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      { path: "/", element: <FoodPage /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/menu/:resid", element: <Menucard /> },
      { path: "/restaurant/:slug", element: <ResturantCardMenu /> },
      { path: "/cart", element: <CartPage /> },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <CartProvider>
    <RouterProvider router={appRouter} />
  </CartProvider>,
);
