export default function CountyDetails({ county }) {
  if (!county) return <div>Select a county to see details</div>;

  return (
    <div>
      <h3>{county.name}</h3>
      <p><strong>Capital:</strong> {county.capital}</p>
      <p><strong>Population:</strong> {county.population.toLocaleString()}</p>
      <p><strong>Area:</strong> {county.area}</p>
    </div>
  );
}