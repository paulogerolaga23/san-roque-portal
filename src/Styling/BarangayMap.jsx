import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { motion, AnimatePresence } from "framer-motion";
import "leaflet/dist/leaflet.css";

// Fix Leaflet's default icon issue in React (optional)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const barangayPosition = [15.1199571, 120.728356];

// Component to animate zoom smoothly when zooming in/out
const SmoothZoom = () => {
  const map = useMap();

  useEffect(() => {
    const onWheel = (e) => {
      e.preventDefault();
      let zoom = map.getZoom();
      if (e.deltaY < 0) {
        zoom = Math.min(zoom + 1, 18); // max zoom 18 for closer look
      } else {
        zoom = Math.max(zoom - 1, 13); // min zoom 13 to keep context
      }
      map.setZoom(zoom, { animate: true });
    };

    map.getContainer().addEventListener("wheel", onWheel, { passive: false });

    return () => {
      map.getContainer().removeEventListener("wheel", onWheel);
    };
  }, [map]);

  return null;
};

const BarangayMap = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="
        max-w-4xl mx-auto my-10 rounded-3xl overflow-hidden
        bg-gradient-to-br from-emerald-100 via-emerald-50 to-white
        border-2 border-transparent
        transform transition-transform duration-400
        hover:border-emerald-400 hover:shadow-lg hover:scale-[1.02]
        cursor-pointer
      "
      style={{ willChange: "transform, opacity" }}
    >
      <AnimatePresence>
        {!loaded ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center h-96 text-emerald-600 text-lg font-semibold select-none"
          >
            Loading map...
          </motion.div>
        ) : (
          <motion.div
            key="map"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="h-96 w-full rounded-3xl"
          >
            <MapContainer
              center={barangayPosition}
              zoom={15}
              scrollWheelZoom={false} // disable default wheel zoom
              className="h-full w-full rounded-3xl"
              style={{ willChange: "transform" }}
            >
              <SmoothZoom />
              <TileLayer
                attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={barangayPosition}>
                <Popup
                  autoClose={false}
                  className="border-emerald-500 shadow-lg rounded-lg"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: "spring", stiffness: 150, damping: 15 }}
                    className="font-semibold text-emerald-700"
                  >
                    Barangay Hall Location
                  </motion.div>
                </Popup>
              </Marker>
            </MapContainer>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default BarangayMap;
