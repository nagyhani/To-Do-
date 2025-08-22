import React from "react";
import MainLayout from "./MainLayout/MainLayout";
import { createBrowserRouter, RouterProvider } from "react-router";
import Login from "./Login/Login";
import SignUp from "./SignUp/SignUp";
import "flowbite";
import Home from "./Home/Home";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import ProtectedRouting from "./ProtecredRouting/ProtectedRouting";
import { AuthContextProvider } from "./Context/AuthContext";
import Tasks from "./Tasks/Tasks";

export default function App() {
  
  const queryClient = new QueryClient();

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        { index: true, element: <SignUp /> },
        { path: "login", element: <Login /> },
        { path: "home", element: <ProtectedRouting><Home /></ProtectedRouting>  },
         { path: "Tasks", element: <ProtectedRouting><Tasks /></ProtectedRouting>  },
      ],
    },
  ]);

  return (
    
    <>
   
    <QueryClientProvider client={queryClient}>
      <Toaster/>
      <AuthContextProvider><RouterProvider router={routes} /></AuthContextProvider>
      
    </QueryClientProvider>
    </>
  );
}