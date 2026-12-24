import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { errMsg } from "../api.js";
import Logo from "../components/Logo.jsx";
import ProductImage from "../components/ProductImage.jsx";

const STATUSES = ["NEW", "IN_PROGRESS", "RESPONDED", "CLOSED"];
const DEFAULT_SPECS = [
  "Operating Voltage",
  "Sensing Distance",
  "Output Type",
  "Connection",
  "Material",
];
const lines = (s) =>
  s
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);

function ProductForm({ initial, cats, onClose, onSaved }) {
  const [f, setF] = useState(() => ({
    name: initial?.name || "",
    brand: initial?.brand || "SSE",
    modelNumber: initial?.modelNumber || "",
    shortDescription: initial?.shortDescription || "",
    description: initial?.description || "",
    categoryId: initial?.category?.id || "",
    images: initial?.images || [],
    datasheetUrl: initial?.datasheetUrl || "",
    featured: !!initial?.featured,
    features: (initial?.features || []).join("\n"),
    applications: (initial?.applications || []).join("\n"),
    benefits: (initial?.benefits || []).join("\n"),
    specs:
      initial?.specs && Object.keys(initial.specs).length
        ? Object.entries(initial.specs)
        : DEFAULT_SPECS.map((k) => [k, ""]),
  }));
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const up = (e) => setF((s) => ({ ...s, [e.target.name]: e.target.value }));
  const upload = async (files, type) => {
    try {
      for (const file of files) {
        const fd = new FormData();
        fd.append("file", file);
        const r = await api.post("/admin/upload", fd, { params: { type } });
        setF((s) =>
          type === "pdf"
            ? { ...s, datasheetUrl: r.data.url }
            : { ...s, images: [...s.images, r.data.url] },
        );
      }
    } catch (e) {
      setErr(errMsg(e));
    }
  };
  const setSpec = (i, j, v) =>
    setF((s) => ({
      ...s,
      specs: s.specs.map((r, k) => (k === i ? (j ? [r[0], v] : [v, r[1]]) : r)),
    }));
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const payload = {
      name: f.name,
      brand: f.brand,
      modelNumber: f.modelNumber,
      shortDescription: f.shortDescription,
      description: f.description,
      categoryId: f.categoryId ? Number(f.categoryId) : null,
      images: f.images,
      datasheetUrl: f.datasheetUrl,
      featured: f.featured,
      features: lines(f.features),
      applications: lines(f.applications),
      benefits: lines(f.benefits),
      specs: Object.fromEntries(
        f.specs.filter(([k, v]) => k.trim() && v.trim()),
      ),
    };
    try {
      initial?.id
        ? await api.put("/admin/products/" + initial.id, payload)
        : await api.post("/admin/products", payload);
      onSaved();
    } catch (x) {
      setErr(errMsg(x));
      setBusy(false);
    }
  };
  return (
    <div className="backdrop">
      <div className="modal wide">
        <button className="x" onClick={onClose}>
          ×
        </button>
        <form onSubmit={submit}>
          <h3>{initial?.id ? "Edit Product" : "Add Product"}</h3>
          <div className="grid2">
            <label>
              Product Name *
              <input name="name" value={f.name} onChange={up} required />
            </label>
            <label>
              Brand
              <input name="brand" value={f.brand} onChange={up} />
            </label>
            <label>
              Model Number *
              <input
                name="modelNumber"
                value={f.modelNumber}
                onChange={up}
                required
              />
            </label>
            <label>
              Category
              <select name="categoryId" value={f.categoryId} onChange={up}>
                <option value="">— Select —</option>
                {cats.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Short Description
            <input
              name="shortDescription"
              value={f.shortDescription}
              onChange={up}
            />
          </label>
          <label>
            Full Description
            <textarea
              name="description"
              rows="3"
              value={f.description}
              onChange={up}
            />
          </label>
          <h4>Specifications</h4>
          {f.specs.map((r, i) => (
            <div className="specrow" key={i}>
              <input
                placeholder="Name"
                value={r[0]}
                onChange={(e) => setSpec(i, 0, e.target.value)}
              />
              <input
                placeholder="Value"
                value={r[1]}
                onChange={(e) => setSpec(i, 1, e.target.value)}
              />
              <button
                type="button"
                className="btn-sm danger"
                onClick={() =>
                  setF((s) => ({
                    ...s,
                    specs: s.specs.filter((_, k) => k !== i),
                  }))
                }
              >
                ✕
              </button>
            </div>
          ))}
          <button
            type="button"
            className="btn-sm"
            onClick={() =>
              setF((s) => ({ ...s, specs: [...s.specs, ["", ""]] }))
            }
          >
            + Add specification
          </button>
          <div className="grid3">
            <label>
              Features (one per line)
              <textarea
                name="features"
                rows="4"
                value={f.features}
                onChange={up}
              />
            </label>
            <label>
              Benefits (one per line)
              <textarea
                name="benefits"
                rows="4"
                value={f.benefits}
                onChange={up}
              />
            </label>
            <label>
              Applications (one per line)
              <textarea
                name="applications"
                rows="4"
                value={f.applications}
                onChange={up}
              />
            </label>
          </div>
          <h4>Images</h4>
          <div className="imgs">
            {f.images.map((u) => (
              <div key={u}>
                <img src={u} alt="" />
                <button
                  type="button"
                  onClick={() =>
                    setF((s) => ({
                      ...s,
                      images: s.images.filter((x) => x !== u),
                    }))
                  }
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => upload([...e.target.files], "image")}
          />
          <h4>PDF Datasheet</h4>
          {f.datasheetUrl && (
            <p>
              <a href={f.datasheetUrl} target="_blank" rel="noreferrer">
                {f.datasheetUrl}
              </a>{" "}
              <button
                type="button"
                className="btn-sm danger"
                onClick={() => setF((s) => ({ ...s, datasheetUrl: "" }))}
              >
                Remove
              </button>
            </p>
          )}
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) =>
              e.target.files[0] && upload([e.target.files[0]], "pdf")
            }
          />
          <label className="check">
            <input
              type="checkbox"
              checked={f.featured}
              onChange={(e) =>
                setF((s) => ({ ...s, featured: e.target.checked }))
              }
            />{" "}
            Show as featured product on homepage
          </label>
          {err && <p className="err">{err}</p>}
          <button className="btn" disabled={busy}>
            {busy ? "Saving…" : "Save Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Products() {
  const [items, setItems] = useState([]);
  const [cats, setCats] = useState([]);
  const [edit, setEdit] = useState(null);
  const [q, setQ] = useState("");
  const load = () => {
    api.get("/public/products").then((r) => setItems(r.data));
    api.get("/public/categories").then((r) => setCats(r.data));
  };
  useEffect(load, []);
  const del = async (p) => {
    if (!window.confirm(`Delete "${p.name}"?`)) return;
    await api.delete("/admin/products/" + p.id);
    load();
  };
  const shown = items.filter((p) =>
    (p.name + p.modelNumber).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div>
      <div className="bar">
        <h2>Products ({items.length})</h2>
        <input
          placeholder="Filter…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="btn" onClick={() => setEdit({})}>
          + Add Product
        </button>
      </div>
      <div className="tbl-wrap">
        <table className="table">
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Model</th>
              <th>Category</th>
              <th>Featured</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p.id}>
                <td className="thumb">
                  <ProductImage p={p} />
                </td>
                <td>{p.name}</td>
                <td>{p.modelNumber}</td>
                <td>{p.category?.name}</td>
                <td>{p.featured ? "Yes" : "—"}</td>
                <td className="nowrap">
                  <button className="btn-sm" onClick={() => setEdit(p)}>
                    Edit
                  </button>{" "}
                  <button className="btn-sm danger" onClick={() => del(p)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {edit && (
        <ProductForm
          initial={edit}
          cats={cats}
          onClose={() => setEdit(null)}
          onSaved={() => {
            setEdit(null);
            load();
          }}
        />
      )}
    </div>
  );
}

function Categories() {
  const [cats, setCats] = useState([]);
  const [f, setF] = useState({ id: null, name: "", description: "" });
  const [err, setErr] = useState("");
  const load = () => api.get("/public/categories").then((r) => setCats(r.data));
  useEffect(() => {
    load();
  }, []);
  const save = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      f.id
        ? await api.put("/admin/categories/" + f.id, f)
        : await api.post("/admin/categories", f);
      setF({ id: null, name: "", description: "" });
      load();
    } catch (x) {
      setErr(errMsg(x));
    }
  };
  const del = async (c) => {
    if (!window.confirm(`Delete category "${c.name}"?`)) return;
    try {
      await api.delete("/admin/categories/" + c.id);
      load();
    } catch (x) {
      setErr(errMsg(x));
    }
  };
  return (
    <div>
      <h2>Categories</h2>
      <form className="inline-form" onSubmit={save}>
        <input
          placeholder="Category name *"
          value={f.name}
          onChange={(e) => setF({ ...f, name: e.target.value })}
          required
        />
        <input
          placeholder="Description"
          value={f.description || ""}
          onChange={(e) => setF({ ...f, description: e.target.value })}
        />
        <button className="btn">{f.id ? "Update" : "Add"}</button>
        {f.id && (
          <button
            type="button"
            className="btn btn-o"
            onClick={() => setF({ id: null, name: "", description: "" })}
          >
            Cancel
          </button>
        )}
      </form>
      {err && <p className="err">{err}</p>}
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cats.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.description}</td>
              <td className="nowrap">
                <button className="btn-sm" onClick={() => setF(c)}>
                  Edit
                </button>{" "}
                <button className="btn-sm danger" onClick={() => del(c)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Enquiries() {
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(null);
  const load = () => api.get("/admin/inquiries").then((r) => setRows(r.data));
  useEffect(() => {
    load();
  }, []);
  const setStatus = async (id, status) => {
    await api.patch(`/admin/inquiries/${id}/status`, { status });
    load();
  };
  return (
    <div>
      <div className="bar">
        <h2>Customer Enquiries ({rows.length})</h2>
        <button className="btn btn-o" onClick={load}>
          Refresh
        </button>
      </div>
      <div className="tbl-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Contact</th>
              <th>Product</th>
              <th>Qty</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => [
              <tr
                key={r.id}
                onClick={() => setOpen(open === r.id ? null : r.id)}
                className="click"
              >
                <td>{r.id}</td>
                <td>{new Date(r.createdAt).toLocaleString()}</td>
                <td>
                  {r.customerName}
                  <br />
                  <small>{r.companyName}</small>
                </td>
                <td>
                  {r.email}
                  <br />
                  <small>{r.mobile}</small>
                </td>
                <td>
                  {r.type === "CONTACT" ? (
                    "General enquiry"
                  ) : (
                    <>
                      {r.productName}
                      <br />
                      <small>{r.modelNumber}</small>
                    </>
                  )}
                </td>
                <td>{r.quantity}</td>
                <td onClick={(e) => e.stopPropagation()}>
                  <select
                    value={r.status}
                    onChange={(e) => setStatus(r.id, e.target.value)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>,
              open === r.id && (
                <tr key={r.id + "m"} className="msg">
                  <td colSpan="7">
                    <b>Message:</b> {r.message}
                  </td>
                </tr>
              ),
            ])}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const nav = useNavigate();
  const [tab, setTab] = useState("products");
  useEffect(() => {
    if (!localStorage.getItem("sse_token")) nav("/admin/login");
  }, [nav]);
  const logout = () => {
    localStorage.removeItem("sse_token");
    nav("/admin/login");
  };
  return (
    <div className="adm">
      <aside>
        <div className="adm-brand">
          <Logo size={34} />
          <b>SSE Admin</b>
        </div>
        {["products", "categories", "enquiries"].map((t) => (
          <button
            key={t}
            className={tab === t ? "on" : ""}
            onClick={() => setTab(t)}
          >
            {t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
        <a href="/" target="_blank" rel="noreferrer">
          View website ↗
        </a>
        <button onClick={logout}>Logout</button>
      </aside>
      <section>
        {tab === "products" && <Products />}
        {tab === "categories" && <Categories />}
        {tab === "enquiries" && <Enquiries />}
      </section>
    </div>
  );
}
