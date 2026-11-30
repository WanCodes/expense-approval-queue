import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ExpenseQueue } from "./features/expenses";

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
