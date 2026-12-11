export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      className="form-control"
      placeholder="Buscar por nombre, tipo o lugar"
      aria-label="Buscar eventos"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
