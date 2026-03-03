import { useState } from "react";
import { counties } from "./data/counties";
import RomaniaMap from "./components/RomaniaMap";

function App() {
  const [selectedCounty, setSelectedCounty] = useState(null);

  return (
    <>
      <h1>Romania Counties Map</h1>
      <p>Click on a county to see details</p>
    <div>
      <RomaniaMap selected={selectedCounty} onSelect={setSelectedCounty} counties={counties} />
    </div>
    </>
  );
}

export default App
