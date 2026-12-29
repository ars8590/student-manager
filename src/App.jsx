
import 'bootstrap/dist/css/bootstrap.min.css';

import { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';

import Home from "./pages/Home";
import StudentDetails from "./pages/StudentDetails";
import Dashboard from "./pages/Dashboard";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Header from "./components/Header";
import Footer from "./components/Footer";

import { setStudents } from './redux/studentSlice';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Protected Route
function ProtectedRoute({ children }) {

  const { isAuthenticated } = useSelector(
    (state) => state.authState
  );

  return isAuthenticated ? children : <Navigate to="/login" />;
}

function App() {

  const dispatch = useDispatch();

  const fetchStudents = async () => {

    try {

      const savedStudents = JSON.parse(
        localStorage.getItem("students")
      );

      if (savedStudents && savedStudents.length > 0) {
        return;
      }

      const response = await axios.get(
        'https://dummyjson.com/users'
      );

      dispatch(setStudents(response.data.users));

    } catch (error) {

      console.log("Error fetching students:", error);

    }

  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (

    <BrowserRouter>

      <Header />

      <Routes>

        {/* Public Routes */}

        <Route path="/" element={<Home />} />

        <Route
          path="/student/:id"
          element={<StudentDetails />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />


        {/* Protected Routes */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/students"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/add"
          element={
            <ProtectedRoute>
              <AddStudent />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/edit/:id"
          element={
            <ProtectedRoute>
              <EditStudent />
            </ProtectedRoute>
          }
        />

      </Routes>

      <Footer />

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />

    </BrowserRouter>

  );

}

export default App;
