import { createBrowserRouter } from "react-router";
import Root from "../RootLayout/Root";
import Home from "../Pages/Home/Home";
import ProjectsPage from "../Pages/Projects/Projects";
import AboutPage from "../Pages/About/About";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "projects",
        Component: ProjectsPage,
      },
      {
        path: "about",
        Component: AboutPage,
      },
    ],
  },
]);
