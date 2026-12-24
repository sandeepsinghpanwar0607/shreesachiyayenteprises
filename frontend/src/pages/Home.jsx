import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api.js";
import { COMPANY } from "../config.js";
import SensorImage from "../components/SensorImage.jsx";
import ProductCard from "../components/ProductCard.jsx";
const INDUSTRIES = [
  "Automotive",
  "Packaging",
  "Food & Beverage",
  "Pharmaceuticals",
  "Steel & Metals",
  "Textile",
  "Material Handling",
  "Oil & Gas",
];
export default function Home() {
  const [cats, setCats] = useState([]);
  const [featured, setFeatured] = useState([]);
  useEffect(() => {
    api.get("/public/categories").then((r) => setCats(r.data));
    api.get("/public/products/featured").then((r) => setFeatured(r.data));
  }, []);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div>
            <span className="pill">Industrial Automation Partner</span>
            <h1>Precision Sensors for Smarter Industry</h1>
            <p>
              {COMPANY.name} supplies photoelectric, inductive, ultrasonic,
              safety, vision and measurement sensors with complete technical
              data for your automation needs.
            </p>
            <div className="actions">
              <Link className="btn btn-light" to="/products">
                Browse Catalogue
              </Link>
              <Link className="btn btn-ghost" to="/contact">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="hero-img">
            <SensorImage seed={0} />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap about">
          <div>
            <h2 className="sec-title">About {COMPANY.short}</h2>
            <p>
              {COMPANY.name} is a trusted supplier of industrial sensors and
              automation components. We help manufacturers choose the right
              product with detailed specifications, datasheets and responsive
              technical support.
            </p>
          </div>
          <div className="stats">
            <div>
              <b>16</b>
              <span>Product categories</span>
            </div>
            <div>
              <b>100+</b>
              <span>Industrial products</span>
            </div>
            <div>
              <b>24h</b>
              <span>Enquiry response</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <h2 className="sec-title">Popular Product Categories</h2>
          <div className="tiles">
            {cats.map((c) => (
              <Link
                key={c.id}
                to={`/products?category=${c.id}`}
                className="tile"
              >
                <span className="ic">{c.name[0]}</span>
                <h3>{c.name}</h3>
                <span className="more">Browse →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2 className="sec-title">Featured Products</h2>
          <div className="cards">
            {featured.slice(0, 8).map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
          <div className="center">
            <Link className="btn" to="/products">
              View All Products
            </Link>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <h2 className="sec-title">Industries We Serve</h2>
          <div className="chips-lg">
            {INDUSTRIES.map((i) => (
              <span key={i}>{i}</span>
            ))}
          </div>
        </div>
      </section>
      <section className="cta">
        <div className="wrap">
          <h2>Need help selecting a sensor?</h2>
          <p>
            {COMPANY.phone} &nbsp;|&nbsp; {COMPANY.email}
          </p>
          <Link className="btn btn-light" to="/contact">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
