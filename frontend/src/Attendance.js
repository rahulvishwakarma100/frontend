import React, { useEffect, useMemo, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Circle, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

// Leaflet Marker Fix
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Distance calculation
function haversine(a, b) {
  const R = 6371000;
  const toRad = (x) => (x * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Center map on user
function CenterOn({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.flyTo([position.lat, position.lng], 16, { duration: 0.5 });
  }, [position, map]);
  return null;
}

const Attendance = () => {
  const [tracking, setTracking] = useState(false);
  const [permission, setPermission] = useState("prompt");
  const [position, setPosition] = useState(null);
  const [accuracy, setAccuracy] = useState(null);
  const [speed, setSpeed] = useState(null);
  const [path, setPath] = useState([]);
  const [totalDist, setTotalDist] = useState(0);
  const [startedAt, setStartedAt] = useState(null);
  const [history, setHistory] = useState([]); // old sessions
  const [replayPath, setReplayPath] = useState([]);
  const [replayIndex, setReplayIndex] = useState(0);
  const [geofenceCenter, setGeofenceCenter] = useState({ lat: 20.5937, lng: 78.9629 });
  const [geofenceRadius, setGeofenceRadius] = useState(5000); // 5km
  const watchIdRef = useRef(null);

  // Load history from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("locationHistory")) || [];
    setHistory(saved);
  }, []);

  // Permission check
  useEffect(() => {
    if (navigator.permissions?.query) {
      navigator.permissions.query({ name: "geolocation" }).then((res) => {
        setPermission(res.state);
        res.onchange = () => setPermission(res.state);
      });
    }
  }, []);

  const startTracking = () => {
    if (!("geolocation" in navigator)) {
      alert("Geolocation not supported");
      return;
    }
    if (tracking) return;

    setPath([]);
    setTotalDist(0);
    setStartedAt(Date.now());

    const id = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, accuracy, speed } = pos.coords;
        const point = { lat: latitude, lng: longitude, t: pos.timestamp };
        setPosition({ lat: latitude, lng: longitude });
        setAccuracy(accuracy ?? null);
        setSpeed(typeof speed === "number" ? speed : null);

        // Check geofence
        const d = haversine(point, geofenceCenter);
        if (d > geofenceRadius) {
          alert("⚠️ Out of geofence boundary!");
        }

        setPath((prev) => {
          if (prev.length === 0) return [point];
          const last = prev[prev.length - 1];
          const dist = haversine(last, point);
          if (dist > 0.5) {
            setTotalDist((m) => m + dist);
            return [...prev, point];
          }
          return [...prev.slice(0, -1), point];
        });
      },
      (err) => {
        console.error(err);
        alert("Location error: " + err.message);
        stopTracking();
      },
      { enableHighAccuracy: true, maximumAge: 1000, timeout: 10000 }
    );
    watchIdRef.current = id;
    setTracking(true);
  };

  const stopTracking = () => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setTracking(false);

    if (path.length) {
      const newSession = {
        id: Date.now(),
        path,
        dist: totalDist,
        duration: Date.now() - startedAt,
      };
      const updated = [...history, newSession];
      setHistory(updated);
      localStorage.setItem("locationHistory", JSON.stringify(updated));
    }
  };

  const clearPath = () => {
    setPath([]);
    setTotalDist(0);
    setStartedAt(null);
  };

  useEffect(() => () => stopTracking(), []);

  const durationStr = useMemo(() => {
    if (!startedAt) return "--:--:--";
    const ms = Date.now() - startedAt;
    const s = Math.floor(ms / 1000) % 60;
    const m = Math.floor(ms / 60000) % 60;
    const h = Math.floor(ms / 3600000);
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s
      .toString()
      .padStart(2, "0")}`;
  }, [startedAt, path.length]);

  const km = (totalDist / 1000).toFixed(3);
  const kmh = speed != null ? (speed * 3.6).toFixed(1) : "-";

  // Replay old route
  const replayRoute = (session) => {
    setReplayPath([]);
    setReplayIndex(0);
    let i = 0;
    const interval = setInterval(() => {
      if (i >= session.path.length) return clearInterval(interval);
      setReplayPath((prev) => [...prev, session.path[i]]);
      i++;
    }, 500);
  };

  const shareSOS = () => {
    if (!position) return alert("Location not ready");
    const mapsUrl = `https://www.google.com/maps?q=${position.lat},${position.lng}`;
    if (navigator.share) {
      navigator.share({ title: "SOS 🚨", text: "Help me! My location:", url: mapsUrl });
    } else {
      window.open(`https://wa.me/?text=SOS%20🚨%20My%20location:%20${mapsUrl}`, "_blank");
    }
  };

  // Chart Data
  const chartData = {
    labels: history.map((h) => new Date(h.id).toLocaleTimeString()),
    datasets: [
      {
        label: "Distance (km)",
        data: history.map((h) => (h.dist / 1000).toFixed(2)),
        borderColor: "blue",
        backgroundColor: "lightblue",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">📍 Pro Live Location Tracker</h1>

      <div className="flex gap-2 mb-4">
        {!tracking ? (
          <button onClick={startTracking} className="px-4 py-2 bg-green-600 text-white rounded">
            ▶ Start
          </button>
        ) : (
          <button onClick={stopTracking} className="px-4 py-2 bg-red-600 text-white rounded">
            ⏹ Stop
          </button>
        )}
        <button onClick={clearPath} className="px-4 py-2 bg-gray-300 rounded">
          🔄 Reset
        </button>
        <button onClick={shareSOS} className="px-4 py-2 bg-orange-500 text-white rounded">
          🚨 SOS
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Map */}
        <div className="md:col-span-2 bg-white shadow rounded">
          <div className="h-[60vh]">
            <MapContainer
              center={position ? [position.lat, position.lng] : [20.5937, 78.9629]}
              zoom={position ? 16 : 5}
              scrollWheelZoom
              className="h-full w-full"
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {position && (
                <>
                  <CenterOn position={position} />
                  <Marker position={[position.lat, position.lng]} />
                  {path.length > 1 && <Polyline positions={path.map((p) => [p.lat, p.lng])} />}
                </>
              )}
              {/* Replay Route */}
              {replayPath.length > 1 && (
                <Polyline positions={replayPath.map((p) => [p.lat, p.lng])} color="red" />
              )}
              {/* Geofence */}
              <Circle center={geofenceCenter} radius={geofenceRadius} color="blue" />
              {/* Dummy multiple users */}
              <Marker position={[20.6, 78.9]} />
              <Marker position={[20.8, 79.1]} />
            </MapContainer>
          </div>
        </div>

        {/* Status Panel */}
        <div className="bg-white shadow rounded p-4 space-y-3">
          <h2 className="font-bold">Status</h2>
          <p>Permission: <b>{permission}</b></p>
          <p>Duration: {durationStr}</p>
          <p>Distance: {km} km</p>
          <p>Speed: {kmh} km/h</p>
          <p>Accuracy: {accuracy ? `${Math.round(accuracy)} m` : "-"}</p>
          <p>
            Position:{" "}
            {position ? `${position.lat.toFixed(5)}, ${position.lng.toFixed(5)}` : "N/A"}
          </p>
        </div>
      </div>

      {/* History Section */}
      <div className="bg-white shadow rounded p-4 mt-4">
        <h2 className="font-bold mb-2">📜 Route History</h2>
        {history.length ? (
          <ul className="space-y-2">
            {history.map((h) => (
              <li key={h.id} className="flex justify-between border-b pb-1">
                <span>{new Date(h.id).toLocaleString()}</span>
                <span>{(h.dist / 1000).toFixed(2)} km</span>
                <button
                  onClick={() => replayRoute(h)}
                  className="text-blue-600 underline"
                >
                  ▶ Replay
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No history yet</p>
        )}
      </div>

      {/* Reports */}
      <div className="bg-white shadow rounded p-4 mt-4">
        <h2 className="font-bold mb-2">📊 Reports</h2>
        <Line data={chartData} />
      </div>
    </div>
  );
};

export default Attendance;
