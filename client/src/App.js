import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/home/home';
import SignIn from './pages/signIn';
import Dashboard from './pages/dashboard';
import Data from './pages/data';
import Transactions from './pages/transaction';
import Reminders from './pages/reminders';
import Logout from './pages/Logout';
import Gallery from './pages/home/Gallery';
import ClassesPage from './pages/home/classes';
import Instructors from './pages/home/instructors';
import { Toaster } from 'react-hot-toast';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signin" element={<SignIn/>} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/data" element={<Data />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/instructors" element={<Instructors />} />
          <Route path="/reminders" element={<Reminders />} />
          <Route path="/classes" element={<ClassesPage />} />
          <Route path="/logout" element={<Logout/>}/>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;
