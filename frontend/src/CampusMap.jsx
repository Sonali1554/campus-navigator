import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import L from "leaflet";
import RouteMap from "./RouteMap";

// 🔧 Fix Leaflet marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// 📍 Campus center (VIT Bhopal)
const center = [23.07753, 76.85143];

// 🔁 Fly-to helper
function FlyToLocation({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo(position, 18);
    }
  }, [position, map]);

  return null;
}

export default function CampusMap() {
  const [pois, setPois] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPos, setSelectedPos] = useState(null);
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);

  // 🎛️ Filters
  const [filters, setFilters] = useState({
    Academic: true,
    Hostel: true,
    Library: true,
    Food: true,
    Sports: true,
    Admin: true,
    Entrance: true,
  });

  // 🔄 Fetch POIs
  useEffect(() => {
    fetch("http://localhost:5000/api/pois")
      .then((res) => res.json())
      .then((data) => setPois(data))
      .catch((err) => console.error("API error:", err));
  }, []);

  // 🔍 Search
  const handleSearch = () => {
    if (!search.trim()) return;

    const normalize = (t) =>
      t.toLowerCase().replace(/[^a-z0-9]/g, "");

    const found = pois.find((p) =>
      normalize(p.name).includes(normalize(search))
    );

    if (found) {
      setSelectedPos([found.latitude, found.longitude]);
    } else {
      alert("Building not found");
    }
  };

  return (
    <>
      {/* 🔍 Search Bar */}
      <div style={uiBox}>
        <input
          type="text"
          placeholder="Search building..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {/* 🎛️ Filters */}
      <div style={{ ...uiBox, top: "70px" }}>
        {Object.keys(filters).map((cat) => (
          <label key={cat} style={{ display: "block" }}>
            <input
              type="checkbox"
              checked={filters[cat]}
              onChange={() =>
                setFilters({ ...filters, [cat]: !filters[cat] })
              }
            />{" "}
            {cat}
          </label>
        ))}
      </div>

      {/* 🧭 Route Selector */}
      <div style={{ ...uiBox, top: "220px" }}>
        <div>
          <b>From:</b>
          <select
            onChange={(e) => {
              const poi = pois.find((p) => p._id === e.target.value);
              setFrom(poi ? [poi.latitude, poi.longitude] : null);
            }}
          >
            <option value="">Select</option>
            {pois.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginTop: "5px" }}>
          <b>To:</b>
          <select
            onChange={(e) => {
              const poi = pois.find((p) => p._id === e.target.value);
              setTo(poi ? [poi.latitude, poi.longitude] : null);
            }}
          >
            <option value="">Select</option>
            {pois.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 🗺️ MAP */}
      <MapContainer center={center} zoom={16} style={{ height: "100vh" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* 🧭 ROUTE */}
        {from && to && <RouteMap from={from} to={to} />}

        {/* 🔁 Fly to search */}
        {selectedPos && <FlyToLocation position={selectedPos} />}

        {/* 📍 MARKERS */}
        {pois
          .filter((poi) => filters[poi.category])
          .map((poi) => (
            <Marker
              key={poi._id}
              position={[poi.latitude, poi.longitude]}
            >
              <Popup>
                <strong>{poi.name}</strong>
                <br />
                {poi.category}
                <br />
                {poi.description}
              </Popup>
            </Marker>
          ))}
      </MapContainer>
    </>
  );
}

// 🎨 UI box style
const uiBox = {
  position: "absolute",
  zIndex: 1000,
  background: "white",
  padding: "10px",
  margin: "10px",
  borderRadius: "6px",
};

