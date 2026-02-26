import { createHashRouter } from "react-router";
import Home from "./pages/front/Home";
import FrontendLayout from "./layout/FrontendLayout";
import Products from "./pages/front/Products";
import SingleProduct from "./pages/front/SingleProduct";
import Cart from "./pages/front/Cart";
import NotFound from "./pages/front/NotFound";
import Checkout from "./pages/front/CheckOut";
import LoginPage from "./pages/LoginPage";
import AdminLayout from "./layout/AdminLayout";
import AdminProduct from "./pages/admin/AdminProduct";
import AdminOrder from "./pages/admin/AdminOrder";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminOrderDetail from "./pages/admin/AdminOrderDetail";

//路由表
export const router = createHashRouter([
  {
    path: "/",
    element: <FrontendLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "product/:id",
        element: <SingleProduct />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "checkout",
        element: <Checkout />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "products",
        element: <AdminProduct />,
      },
      {
        path: "orders",
        element: <AdminOrder />,
      },
      {
        path: "orderDetail/:id",
        element: <AdminOrderDetail/>
      }
    ],
  },
]);
