import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import EstimatesList from "./pages/EstimatesList";
import CreateEstimate from "./pages/CreateEstimate";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/estimates"
          element={
            <PrivateRoute>
              <EstimatesList />
            </PrivateRoute>
          }/>
        <Route
          path="/create"
          element={
            <PrivateRoute>
              <CreateEstimate />
            </PrivateRoute>
          }/>
      </Routes>
    </BrowserRouter>
  );
}
