import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "@assets/css/index.css"
import App from './app/App'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { ProgressProvider } from '@bprogress/react';
import '@bprogress/core/css';
const bprogressOptions = {
  minimum: 0.4,
  easing: "ease-in-out",
  speed: 500,
  showSpinner: false,
  trickle: true,
  trickleSpeed: 300,
};

import "@app/i18n";
import ProtectedRoute from '@features/security/ProtectedRoute';
import { AuthProvider } from '@app/context/AuthContext';
import { FlashProvider } from '@app/context/FlashContext';
import { DialogueProvider } from '@app/context/DialogueContext';
import { ThemeProvider } from "@app/context/ThemeContext";

import Home from     "@app/pages/Home";
import ViewPost from "@app/pages/ViewPost";
import ViewUser from "@app/pages/ViewUser";
import AllUsers from "@app/pages/AllUsers";
import EditPost from "@app/pages/EditPost"; 
import UserArea from "@app/pages/UserArea";
import NewPost from  "@app/pages/NewPost";
import Login from    "@app/pages/Login";
import Register from "@app/pages/Register";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedRoute> <App/> </ProtectedRoute>,
    children: [
      { index: true, path: "/:category?", element: <Home/> },
      { path: "/post/:id?",   element: <ViewPost/>   },
      { path: "/user/:id?",   element: <ViewUser/>   },
      { path: "/user/all",    element: <AllUsers/>   },
      { path: "/edit/:id?",   element: <EditPost/>   },
      { path: "/userarea/*",    element: <UserArea/> },
      { path: "/new",         element: <NewPost/>    },
      { path: "/edit/:id?",   element: <EditPost/>   },

  ]},

    { path: "/login", element: <Login/> },
    { path: "/register", element: <Register/> },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProgressProvider color="#fff" options={bprogressOptions}>
    <ThemeProvider>
    <AuthProvider>
      <FlashProvider>
        <DialogueProvider>
          <RouterProvider router={routes} />
        </DialogueProvider>
      </FlashProvider>
    </AuthProvider>
      </ThemeProvider>
    </ProgressProvider>
  </StrictMode>,
)
