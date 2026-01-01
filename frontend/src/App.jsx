import { useState } from "react";
import CampusMap from "./CampusMap";
import AdminPanel from "./AdminPanel";
import AdminLogin from "./AdminLogin";

export default function App() {
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  if (showAdmin && !adminLoggedIn) {
    return <AdminLogin onLogin={() => setAdminLoggedIn(true)} />;
  }

  return (
    <>
      <button
        style={{ position: "absolute", zIndex: 2000, right: 10, top: 10 }}
        onClick={() => setShowAdmin(!showAdmin)}
      >
        {showAdmin ? "Go to Map" : "Admin Panel"}
      </button>

      {showAdmin ? <AdminPanel /> : <CampusMap />}
    </>
  );
}

