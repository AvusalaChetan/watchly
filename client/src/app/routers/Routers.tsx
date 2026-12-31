import { lazy, Suspense, useEffect } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import Dashboard from "../../feature/admin/ui/pages/Dashboard";
import { refreshAccessToken } from "../../feature/auth/state/auth/authAction";
import Otp from "../../feature/auth/ui/pages/Otp";
import UpdateVideo from "../../feature/videos/ui/pages/UpdateVideo";
import UploadVideo from "../../feature/videos/ui/pages/UploadVideo";
import { PageLoader } from "../../shared/ui/components/Loaders";
import { AuthPageLoader } from "../../shared/ui/components/loaders/PageLoder";
import NotFoundPage from "../../shared/ui/pages/NotFoundPage";
import AdminLayout from "../layouts/AdminLayout";
import AuthLayout from "../layouts/AuthLayout";
import MainLayout from "../layouts/MainLayout";
import { useAppDispatch } from "../store/hooks/storeHookes";
import AdminRoutes from "./AdminRoute";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

const Register = lazy(() => import("../../feature/auth/ui/pages/Register"));
const Login = lazy(() => import("../../feature/auth/ui/pages/Login"));

const HomePage = lazy(() => import("../../feature/home/ui/pages/HomePage"));
const VideoListPage = lazy(
  () => import("../../feature/videos/ui/pages/VideoListPage"),
);
const WatchPage = lazy(() => import("../../feature/videos/ui/pages/WatchPage"));

const routers = createBrowserRouter([
  {
    path: "/auth",
    element: <PublicRoute />,
    children: [
      {
        path: "",
        element: <AuthLayout />,
        children: [
          {
            path: "register",
            element: (
              <Suspense fallback={<AuthPageLoader />}>
                <Register />
              </Suspense>
            ),
          },
          {
            path: "login",
            element: (
              <Suspense fallback={<AuthPageLoader />}>
                <Login />
              </Suspense>
            ),
          },
          {
            path: "otp",
            element: (
               <Otp/>
            ),
          },
        ],
      },
    ],
  },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        path: "",
        element: <MainLayout />,
        children: [
          {
            path: "",
            element: <Navigate to={"/home"} />,
          },
          {
            path: "home",
            index: true,
            element: (
              <Suspense fallback={<PageLoader />}>
                <HomePage />
              </Suspense>
            ),
          },
          {
            path: "videos",
            index: true,
            element: (
              <Suspense fallback={<PageLoader />}>
                <VideoListPage />
              </Suspense>
            ),
          },
          {
            path: "video/watch/:id",
            element: (
              <Suspense fallback={<PageLoader />}>
                <WatchPage />
              </Suspense>
            ),
          },
        ],
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminRoutes />,
    children: [
      {
        path: "",
        element: <AdminLayout />,
        children: [
          {
            path: "",
            element: <Navigate to={"/admin/dashboard"} />,
          },
          {
            path: "dashboard",
            element: <Dashboard />,
          },
          {
            path: "upload",
            element: <UploadVideo />,
          },
          {
            path: "update/:id",
            element: <UpdateVideo />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

const Router = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(refreshAccessToken());
  }, [dispatch]);

  return <RouterProvider router={routers} />;
};

export default Router;
