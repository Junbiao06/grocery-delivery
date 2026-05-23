import L from "leaflet";
import { MapPinIcon } from "lucide-react";
import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { DashboardOrder } from "./orderTrackingUtils";

interface LiveMapProps {
  order: DashboardOrder;
  liveLocation: DashboardOrder["liveLocation"] | null;
}

const truckIcon = L.divIcon({
  className: "",
  html: '<div class="flex size-9 items-center justify-center rounded-full border-2 border-white bg-app-green text-white shadow-lg">🚚</div>',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -18],
});

const destinationIcon = L.divIcon({
  className: "",
  html: '<div class="flex size-8 items-center justify-center rounded-full border-2 border-white bg-app-orange text-white shadow-lg">📍</div>',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16],
});

const MapUpdater = ({ center }: { center: [number, number] }) => {
  const map = useMap();

  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);

  return null;
};

const LiveMap = ({ order, liveLocation }: LiveMapProps) => {
  const hasLiveLocation = Boolean(liveLocation?.lat && liveLocation.lng);
  const hasDestination = Boolean(
    order.shippingAddress.lat && order.shippingAddress.lng,
  );
  const center: [number, number] = hasLiveLocation
    ? [liveLocation!.lat, liveLocation!.lng]
    : [order.shippingAddress.lat, order.shippingAddress.lng];

  return (
    <div
      className="relative z-0 overflow-hidden rounded-2xl border border-app-border"
      style={{ height: 280 }}
    >
      {hasLiveLocation || hasDestination ? (
        <div className="relative z-0 h-full [&_.leaflet-control-container]:z-10 [&_.leaflet-pane]:z-0 [&_.leaflet-popup-pane]:z-20">
          <MapContainer
            center={center}
            zoom={15}
            style={{ height: "100%", width: "100%" }}
            zoomControl={false}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {hasLiveLocation && (
              <Marker
                position={[liveLocation!.lat, liveLocation!.lng]}
                icon={truckIcon}
              >
                <Popup>
                  {order.status === "Delivered"
                    ? "Delivered Location"
                    : "Delivery Partner"}
                </Popup>
              </Marker>
            )}

            {hasDestination && (
              <Marker
                position={[
                  order.shippingAddress.lat,
                  order.shippingAddress.lng,
                ]}
                icon={destinationIcon}
              >
                <Popup>Delivery Address</Popup>
              </Marker>
            )}

            <MapUpdater center={center} />
          </MapContainer>

          {order.status === "Delivered" && (
            <div className="absolute left-3 top-3 z-10 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-app-green shadow">
              Delivered
            </div>
          )}
        </div>
      ) : (
        <div className="flex h-full items-center justify-center bg-app-green/5">
          <div className="text-center">
            <MapPinIcon className="mx-auto mb-2 size-8 text-app-green/40" />
            <p className="text-sm font-medium text-app-green/50">
              Waiting for delivery partner location...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveMap;
