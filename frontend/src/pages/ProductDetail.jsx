import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api.js';
import ProductImage from '../components/ProductImage.jsx';
import { useInquiry } from '../inquiry.jsx';
export default function ProductDetail() {
  const { id } = useParams(); const inquire = useInquiry();
  const [p, setP] = useState(null); const [err, setErr] = useState(''); const [img, setImg] = useState(0);
  useEffect(() => { setP(null); api.get('/public/products/' + id).then(r => setP(r.data)).catch(() => setErr('Product not found.')); }, [id]);
  if (err) return <div className="wrap section"><p className="err">{err}</p><Link to="/products">← Back to catalogue</Link></div>;
  if (!p) return <div className="wrap section"><p className="muted">Loading…</p></div>;
  const count = p.images?.length ? p.images.length : 3;
  const List = ({ title, items }) => items?.length ? <><h3>{title}</h3><ul className="bul">{items.map(i => <li key={i}>{i}</li>)}</ul></> : null;
  return (
    <div className="wrap section">
      <p className="crumb"><Link to="/products">Products</Link> / {p.category?.name} / {p.name}</p>
      <div className="detail">
        <div><div className="gallery-main"><ProductImage p={p} index={img} /></div>
          <div className="thumbs">{Array.from({ length: count }).map((_, i) => <button key={i} className={i === img ? 'on' : ''} onClick={() => setImg(i)}><ProductImage p={p} index={i} /></button>)}</div></div>
        <div><span className="cat">{p.category?.name}</span><h1>{p.name}</h1>
          <p className="meta"><b>Brand:</b> {p.brand} &nbsp;|&nbsp; <b>Model:</b> {p.modelNumber}</p><p>{p.description}</p>
          <div className="actions"><button className="btn" onClick={() => inquire(p)}>Send Inquiry</button>
            {p.datasheetUrl ? <a className="btn btn-o" href={p.datasheetUrl} target="_blank" rel="noreferrer" download>Download PDF Datasheet</a> : <span className="muted">Datasheet not available</span>}</div></div>
      </div>
      <div className="detail2">
        <div><h3>Technical Specifications</h3><table className="spec"><tbody>{Object.entries(p.specs || {}).map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}<tr><th>Model Number</th><td>{p.modelNumber}</td></tr></tbody></table></div>
        <div><List title="Features" items={p.features} /><List title="Benefits" items={p.benefits} /><List title="Applications" items={p.applications} /></div>
      </div>
    </div>);
}
