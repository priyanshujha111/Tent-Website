import React, { useState } from "react";
import Home from "./components/Home";
import Enquiry from "./components/Enquiry";
import About from "./components/About";
import Services from "./components/Services";
import Contact  from "./components/Contact";

const App = () => {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "home":
        return <Home setPage={setPage} />;

      case "about":
        return <About setPage={setPage} />;

      case "enquiry":
        return <Enquiry setPage={setPage} />;

      case "services":
        return <Services setPage={setPage} />;
        case "contact":
          return <Contact setPage={setPage} />;

      default:
        return <Home setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <main>{renderPage()}</main>
    </div>
  );
};

export default App;