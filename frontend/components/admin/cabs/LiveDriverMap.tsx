"use client";

import React, { useEffect, useRef, useState } from "react";
import { Wifi, Navigation2 } from "lucide-react";

const drivers = [
  {
    id: 1,
    name: "Rajesh K.",
    status: "on_trip",
    location: "Bandra West",
    eta: "12 min",
    lat: 19.0596,
    lng: 72.8295,
    trips: 8,
  },
  {
    id: 2,
    name: "Amit S.",
    status: "available",
    location: "Andheri East",
    eta: null,
    lat: 19.1136,
    lng: 72.8697,
    trips: 5,
  },
  {
    id: 3,
    name: "Priya M.",
    status: "on_trip",
    location: "Powai",
    eta: "8 min",
    lat: 19.1176,
    lng: 72.906,
    trips: 11,
  },
  {
    id: 4,
    name: "Suresh T.",
    status: "available",
    location: "Dadar",
    eta: null,
    lat: 19.0176,
    lng: 72.8439,
    trips: 6,
  },
  {
    id: 5,
    name: "Meera P.",
    status: "offline",
    location: "Thane",
    eta: null,
    lat: 19.2183,
    lng: 72.9781,
    trips: 3,
  },
  {
    id: 6,
    name: "Karan V.",
    status: "on_trip",
    location: "Juhu",
    eta: "5 min",
    lat: 19.1075,
    lng: 72.8263,
    trips: 9,
  },
];

const statusConfig = {
  on_trip: {
    color: "#3b82f6",
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-700",
    dot: "bg-blue-500",
    label: "On Trip",
  },
  available: {
    color: "#10b981",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-700",
    dot: "bg-emerald-500",
    label: "Available",
  },
  offline: {
    color: "#9ca3af",
    badgeBg: "bg-gray-50",
    badgeText: "text-gray-500",
    dot: "bg-gray-400",
    label: "Offline",
  },
};

export default function LiveDriverMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const counts = {
    on_trip: drivers.filter((d) => d.status === "on_trip").length,
    available: drivers.filter((d) => d.status === "available").length,
    offline: drivers.filter((d) => d.status === "offline").length,
  };

  useEffect(() => {
    if (typeof window === "undefined" || mapInstanceRef.current) return;

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => {
      if (!mapRef.current) return;
      const L = (window as any).L;

      const map = L.map(mapRef.current, {
        center: [19.076, 72.877],
        zoom: 12,
        zoomControl: false,
        attributionControl: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(
        map,
      );
      L.control.zoom({ position: "topright" }).addTo(map);

      drivers.forEach((driver) => {
        const cfg = statusConfig[driver.status as keyof typeof statusConfig];
        const pulseHtml =
          driver.status === "on_trip"
            ? `<span style="position:absolute;top:-3px;right:-3px;width:11px;height:11px;background:#93c5fd;border-radius:50%;border:2px solid white;animation:ping 1s cubic-bezier(0,0,0.2,1) infinite;"></span>`
            : "";

        const icon = L.divIcon({
          className: "",
          html: `<div style="position:relative;width:38px;height:38px;">
            <div style="background:${cfg.color};width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid white;box-shadow:0 4px 16px rgba(0,0,0,0.2);">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
            </div>
            ${pulseHtml}
          </div>`,
          iconSize: [38, 38],
          iconAnchor: [19, 19],
        });

        const marker = L.marker([driver.lat, driver.lng], { icon }).addTo(map);
        marker.bindPopup(
          `
          <div style="font-family:system-ui;min-width:170px;padding:2px 0;">
            <p style="font-weight:700;font-size:14px;color:#111827;margin:0 0 2px;">${driver.name}</p>
            <p style="font-size:12px;color:#6b7280;margin:0 0 8px;">${driver.location}</p>
            <div style="display:flex;gap:6px;align-items:center;">
              <span style="background:${cfg.color}22;color:${cfg.color};font-size:11px;font-weight:600;padding:2px 10px;border-radius:999px;">${cfg.label}</span>
              ${driver.eta ? `<span style="font-size:11px;font-weight:600;color:#2563eb;">ETA: ${driver.eta}</span>` : ""}
            </div>
          </div>
        `,
          { maxWidth: 220, className: "custom-popup" },
        );
      });

      mapInstanceRef.current = map;
      setMapLoaded(true);
    };
    document.head.appendChild(script);
  }, []);

  return (
    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div>
          <h3 className="text-sm font-bold text-gray-900">Live Driver Map</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Mumbai · Real-time positions
          </p>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-100 px-3 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <Wifi className="h-3 w-3 text-emerald-500" />
          <span className="text-[11px] font-bold text-emerald-600">LIVE</span>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 divide-x divide-gray-100">
        {[
          { label: "On Trip", count: counts.on_trip, dot: "bg-blue-500" },
          {
            label: "Available",
            count: counts.available,
            dot: "bg-emerald-500",
          },
          { label: "Offline", count: counts.offline, dot: "bg-gray-300" },
        ].map((s) => (
          <div key={s.label} className="flex flex-col items-center py-3 gap-1">
            <div className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${s.dot}`} />
              <span className="text-[11px] text-gray-400 font-medium">
                {s.label}
              </span>
            </div>
            <span className="text-xl font-bold text-gray-900">{s.count}</span>
          </div>
        ))}
      </div>

      {/* Map */}
      <div className="relative" style={{ height: 300 }}>
        {!mapLoaded && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-50">
            <div className="h-7 w-7 rounded-full border-2 border-blue-400 border-t-transparent animate-spin mb-2" />
            <p className="text-xs text-gray-400">Loading map…</p>
          </div>
        )}
        <div ref={mapRef} className="h-full w-full" />
      </div>

      {/* Driver list */}
      <div className="divide-y divide-gray-50 flex-1">
        {drivers.map((driver) => {
          const cfg = statusConfig[driver.status as keyof typeof statusConfig];
          return (
            <button
              key={driver.id}
              onClick={() =>
                setSelected(selected === driver.id ? null : driver.id)
              }
              className={`w-full flex items-center gap-3 px-5 py-2.5 text-left transition-all hover:bg-gray-50 ${selected === driver.id ? "bg-blue-50/60" : ""}`}
            >
              <div
                className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${cfg.badgeBg}`}
              >
                <Navigation2 className={`h-4 w-4 ${cfg.badgeText}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 leading-tight">
                  {driver.name}
                </p>
                <p className="text-[11px] text-gray-400">{driver.location}</p>
              </div>
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${cfg.badgeBg} ${cfg.badgeText}`}
                >
                  {cfg.label}
                </span>
                {driver.eta && (
                  <span className="text-[10px] font-semibold text-blue-500">
                    ETA {driver.eta}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
