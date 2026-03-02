import React, { useState, useRef, useEffect } from "react";
import RomaniaSVG from "../assets/Romania_counties.svg?react";
import "../styles/RomaniaMap.css";
import { idToKey } from "./idToKey";
import { counties } from "../data/counties";

export default function RomaniaMap({ selected, onSelect }) {
  const [popupData, setPopupData] = useState(null);
  const svgRef = useRef(null);

  const handleClick = (e) => {
    const rawId = e.target.id;
    const key = idToKey[rawId];

    if (!key || !counties[key]) {
      console.warn("County key not found:", rawId, key);
      return;
    }

    // Get bounding box of the clicked county
    const bbox = e.target.getBoundingClientRect();
    const svgBox = svgRef.current.getBoundingClientRect();

    // Position relative to map container
    const x = bbox.x + bbox.width / 2 - svgBox.x;
    const y = bbox.y - svgBox.y - 10; // 10px above the path

    setPopupData({ key, x, y });
    onSelect(key);
  };

  // Highlight selected county
  useEffect(() => {
    if (!svgRef.current) return;
    const paths = svgRef.current.querySelectorAll("path");

    paths.forEach((path) => {
      if (path.id === selected) {
        path.classList.add("active");
      } else {
        path.classList.remove("active");
      }
    });
  }, [selected]);

  return (
    <div className="map-container" style={{ position: "relative" }}>
      <RomaniaSVG ref={svgRef} className="romania-svg" onClick={handleClick} />

      {popupData && counties[popupData.key] && (
        <div
          className="county-popup"
          style={{
            position: "absolute",
            left: popupData.x,
            top: popupData.y,
            transform: "translate(-50%, -100%)",
            background: "white",
            padding: "0.5rem",
            border: "1px solid #333",
            borderRadius: "4px",
            zIndex: 100,
            pointerEvents: "none",
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
          }}
        >
          <h3>{counties[popupData.key].name}</h3>
          <p>
            <strong>Capital:</strong> {counties[popupData.key].capital}
          </p>
          <p>
            <strong>Population:</strong>{" "}
            {counties[popupData.key].population.toLocaleString()}
          </p>
          <p>
            <strong>Area:</strong> {counties[popupData.key].area}
          </p>
        </div>
      )}
    </div>
  );
}