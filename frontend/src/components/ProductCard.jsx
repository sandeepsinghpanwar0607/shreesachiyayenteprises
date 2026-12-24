import { Link } from 'react-router-dom';
import ProductImage from './ProductImage.jsx';
import { useInquiry } from '../inquiry.jsx';
export default function ProductCard({ p }) {
  const inquire = useInquiry();
  return (
    <article className="card">
      <Link to={`/products/${p.id}`} className="card-img"><ProductImage p={p} /></Link>
      <div className="card-body">
        {p.category && <span className="cat">{p.category.name}</span>}
        <h3>{p.name}</h3>
        <p className="meta"><b>Brand:</b> {p.brand} &nbsp;|&nbsp; <b>Model:</b> {p.modelNumber}</p>
        <p className="short">{p.shortDescription}</p>
        <ul className="feat">{p.features?.slice(0, 3).map(f => <li key={f}>{f}</li>)}</ul>
        <div className="actions"><Link className="btn btn-o" to={`/products/${p.id}`}>View Details</Link><button className="btn" onClick={() => inquire(p)}>Send Inquiry</button></div>
      </div>
    </article>
  );
}
