import React from "react";
import { ToastContainer } from "react-toastify";

import ColorGenerator from "./ColorGenerator";
import SimpleForm from "./SimpleForm";
import Todo from "./Todo";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import ExpenseTracker from "./ExpenseTracker";

function PageNOtFound() {
  return <h1>Page not found</h1>;
}
const App = () => {
  return (
    <>
    <ExpenseTracker />
      {/* <BrowserRouter>
        <Link to="/">Home</Link> | <Link to="/about">About</Link> |{" "}
        <Link to="/contact">Contact</Link>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about/" element={<About />}></Route>
          <Route path="/about/:id" element={<About />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="*" element={<PageNOtFound />}j></Route>
        </Routes>
      </BrowserRouter> */}
      {/* <Todo /> */}
      {/* <SimpleForm /> */}
      {/* <ColorGenerator /> */}
      <ToastContainer />
    </>
  );
};

export default App;
