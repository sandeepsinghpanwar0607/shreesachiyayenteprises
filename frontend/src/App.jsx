import { useState, useEffect } from "react";
import { Link, NavLink, Outlet, Route, Routes } from "react-router-dom";

import { COMPANY } from "./config.js";
import api from "./api.js";

import Logo from "./components/Logo.jsx";
import { InquiryProvider } from "./inquiry.jsx";

import Home from "./pages/Home.jsx";
import Catalogue from "./pages/Catalogue.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Contact from "./pages/Contact.jsx";
import About from './pages/About.jsx';
import AdminLogin from "./admin/Login.jsx";
import AdminDashboard from "./admin/Dashboard.jsx";

function Layout() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [cats, setCats] = useState([]);

  // Fetch Categories
  useEffect(() => {
    api
      .get("/public/categories")
      .then((response) => {
        setCats(response.data);
      })
      .catch((error) => {
        console.error("Category loading failed:", error);
      });
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const close = () => setMenu(false);

    document.addEventListener("click", close);

    return () => {
      document.removeEventListener("click", close);
    };
  }, []);

  return (
    <InquiryProvider>
      {/* HEADER */}

      <header className="hdr">
        <div className="wrap hdr-in">
          {/* LOGO */}
          <Link to="/" className="brand">
            <b style={{ fontSize: 22 }}>{COMPANY.name}</b>
          </Link>

          {/* MOBILE MENU BUTTON */}

          <button
            className="burger"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            ☰
          </button>

          {/* NAVIGATION */}

          <nav className={open ? "open" : ""} onClick={() => setOpen(false)}>
            <NavLink to="/" end>
              Home
            </NavLink>

            {/* PRODUCTS DROPDOWN */}

            <div className="dd">
              <button
                className="dd-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setMenu(!menu);
                }}
              >
                Products ▾
              </button>

              {menu && (
                <div className="dd-list" onClick={() => setMenu(false)}>
                  <Link to="/products">All Products</Link>

                  {cats.map((c) => (
                    <Link key={c.id} to={`/products?category=${c.id}`}>
                      {c.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
             <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}

      <main>
        <Outlet />
      </main>

      {/* FOOTER */}

      <footer>
        <div className="wrap foot">
          <div>
            <b>{COMPANY.name}</b>

            <p>Industrial sensors & automation products.</p>
          </div>

          <div>
            <p>{COMPANY.email}</p>

            <p>{COMPANY.phone}</p>

            <p>{COMPANY.address}</p>
          </div>
        </div>

        <div className="copy">
          © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          &nbsp;|&nbsp;{" "}
          <Link to="/admin/login" style={{ color: "#cbd5e1" }}>
            Admin Login
          </Link>
        </div>
      </footer>
      {/* WHATSAPP BUTTON */}

      <a
        className="wa"
        href={`https://wa.me/${COMPANY.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
      >
        WhatsApp
      </a>
    </InquiryProvider>
  );
}

// MAIN APP

export default function App() {
  return (
    <Routes>
      {/* PUBLIC WEBSITE */}

      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Catalogue />} />

        <Route path="/products/:id" element={<ProductDetail />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* ADMIN PANEL */}

      <Route path="/admin/login" element={<AdminLogin />} />

      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}
