import SensorImage from './SensorImage.jsx';
export default function ProductImage({ p, index = 0 }) {
  const src = p.images?.[index];
  return src ? <img className="sensor-img" src={src} alt={p.name} loading="lazy" /> : <SensorImage seed={p.id || 0} view={['front', 'side', 'top'][index % 3]} label={p.name} />;
}
