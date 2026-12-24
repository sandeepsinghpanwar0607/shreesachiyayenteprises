import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api.js";
import ProductCard from "../components/ProductCard.jsx";
export default function Catalogue() {
  const [sp, setSp] = useSearchParams();
  const q = sp.get("q") || "",
    cat = sp.get("category") || "";
  const [text, setText] = useState(q);
  const [cats, setCats] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get("/public/categories").then((r) => setCats(r.data));
  }, []);
  useEffect(() => {
    setLoading(true);
    api
      .get("/public/products", { params: { q, category: cat || undefined } })
      .then((r) => setItems(r.data))
      .finally(() => setLoading(false));
  }, [q, cat]);
  const set = (k, v) => {
    const n = new URLSearchParams(sp);
    v ? n.set(k, v) : n.delete(k);
    setSp(n);
  };
  return (
    <div className="wrap section">
      <h1 className="page-title">Product Catalogue</h1>
      <form
        className="search"
        onSubmit={(e) => {
          e.preventDefault();
          set("q", text.trim());
        }}
      >
        <input
          placeholder="Search by product name, model or brand…"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn">Search</button>
      </form>
      <div className="chips">
        <button
          className={!cat ? "chip on" : "chip"}
          onClick={() => set("category", "")}
        >
          All
        </button>
        {cats.map((c) => (
          <button
            key={c.id}
            className={String(c.id) === cat ? "chip on" : "chip"}
            onClick={() => set("category", c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>
      {loading ? (
        <p className="muted">Loading products…</p>
      ) : items.length === 0 ? (
        <p className="muted">No products found.</p>
      ) : (
        <div className="cards">
          {items.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </div>
  );
}
