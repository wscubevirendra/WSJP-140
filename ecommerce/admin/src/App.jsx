import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout'
import DashBoard from './pages/DashBoard'
import Analytics from './pages/Analytics'
import Products from './pages/Products'
import Categories from './pages/Categories'
import NotFound from './pages/NotFound'
import CategoryForm from './pages/CategoryForm'
import { Toaster } from 'sonner'
import AddProduct from './pages/AddProduct'
import UploadImages from './pages/UploadImages'
import ViewProduct from './pages/ViewProduct'
import ProtectRoutes from './components/ProtectRoutes.jsx'
import Login from './pages/Login.jsx'

export default function App() {
  const routers = createBrowserRouter([
    {

      element: <ProtectRoutes />,
      children: [
        {
          path: "/admin",
          element: <Layout />,
          children: [
            {
              path: "/admin",
              element: <DashBoard />
            },
            {
              path: "/admin/analytics",
              element: <Analytics />
            },
            {
              path: "/admin/products",
              element: <Products />
            },
            {
              path: "/admin/categories",
              element: <Categories />
            },
            {
              path: "/admin/category/add",
              element: <CategoryForm />
            },
            {
              path: "/admin/category/edit/:id",
              element: <CategoryForm />
            },
            {
              path: "/admin/product/add",
              element: <AddProduct />
            },
            {
              path: "/admin/product/edit/:id",
              element: <AddProduct />
            },
            {
              path: "/admin/product/upload-images/:id",
              element: <UploadImages />
            },
            {
              path: "/admin/product/view/:id",
              element: <ViewProduct />
            },
            {
              path: "*",
              element: <NotFound />
            }
          ]
        }
      ]
    },
    {
      path: "/login",
      element: <Login />
    }
  ])
  return (
    <>
      <Toaster position="top-right" richColors />
      <RouterProvider router={routers} />
    </>

  )
}
