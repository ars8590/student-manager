
import 'bootstrap/dist/css/bootstrap.min.css';

import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';

import Home from "./pages/Home";
import StudentDetails from "./pages/StudentDetails";

import Dashboard from "./pages/Dashboard";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";


import Header from "./components/Header";
import Footer from "./components/Footer";

import { setStudents } from './redux/studentSlice';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {

  const dispatch = useDispatch();

  const fetchStudents = async () => {

    try {

      const savedStudents = localStorage.getItem("students");

      if (savedStudents) {
        return;
      }

      const response = await axios.get('https://dummyjson.com/users');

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

        <Route path="/" element={<Dashboard />} />
        <Route path="/students" element={<Home />} />

        <Route path="/student/add" element={<AddStudent />} />
        <Route path="/student/edit/:id" element={<EditStudent />} />

        <Route path="/student/:id" element={<StudentDetails />} />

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
