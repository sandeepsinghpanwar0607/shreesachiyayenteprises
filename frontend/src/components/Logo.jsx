export default function Logo({ size = 48 }) {
  return (
    <img
      src="/logo.png"
      alt="SSE logo"
      style={{ height: size, width: "auto", objectFit: "contain" }}
    />
  );
}
