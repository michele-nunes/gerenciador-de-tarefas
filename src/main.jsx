import { render } from "preact";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./app.jsx";
import TaskPage from "./pages/TaskPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/task",
    element: <TaskPage />,
  },
]);

render(<RouterProvider router={router} />, document.getElementById("app"));
