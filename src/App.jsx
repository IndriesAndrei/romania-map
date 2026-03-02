import { useState } from "react";
import { counties } from "./data/counties";
import RomaniaMap from "./components/RomaniaMap";
import CountyDetails from "./components/CountyDetails";

function App() {
  const [selectedCounty, setSelectedCounty] = useState(null);

  return (
    <div style={{ display: "flex", gap: "2rem" }}>
      <RomaniaMap selected={selectedCounty} onSelect={setSelectedCounty} counties={counties} />
      {/* <CountyDetails county={counties[selectedCounty]} />s */}
    </div>
  );
}

export default App
