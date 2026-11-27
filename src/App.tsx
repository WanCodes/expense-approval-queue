import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ExpenseQueue } from "./components/ExpenseQueue";

const router = createBrowserRouter([
  {
    path: "/",
    element: <ExpenseQueue />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
