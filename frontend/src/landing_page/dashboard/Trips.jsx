import { useMemo, useRef, useState } from "react";
import Sidebar from "../Sidebar";
import Navbar from "../Navbar";
import TripLifecycle from "./TripLifecycle"
import "./Trips.css";
import "./button.css"
import {
  Truck,
  CheckCircle,
  Pencil,
  XCircle,
  Car,
  Wrench,
  Clock,
  Search,
  Plus,
  AlertTriangle,
} from "lucide-react";

// --- Mock data 
const INITIAL_TRIPS = [
  { id: "TR001", vehicle: "VAN-05", driver: "Alex", region: "North", status: "On Trip", eta: "45 min", progress: 70 },
  { id: "TR002", vehicle: "TRK-12", driver: "John", region: "East", status: "Completed", eta: "--", progress: 100 },
  { id: "TR003", vehicle: "MINI-01", driver: "Priya", region: "West", status: "Dispatched", eta: "1h 10m", progress: 5 },
  { id: "TR004", vehicle: "--", driver: "--", region: "South", status: "Draft", eta: "Awaiting vehicle", progress: 0 },
  { id: "TR005", vehicle: "VAN-02", driver: "Sara", region: "North", status: "On Trip", eta: "20 min", progress: 85 },
  { id: "TR006", vehicle: "TRK-08", driver: "Marcus", region: "East", status: "Cancelled", eta: "--", progress: 0 },
];

const STATUS_OPTIONS = ["All", "Draft", "Dispatched", "On Trip", "Completed", "Cancelled"];
const REGION_OPTIONS = ["All", "North", "South", "East", "West"];

// Vehicle fleet mock data, used to derive the stat cards above the table.
// Swap for your API call (e.g. GET /api/vehicles) once the backend is ready.
const INITIAL_VEHICLES = [
  { id: "VAN-05", status: "On Trip" },
  { id: "TRK-12", status: "Available" },
  { id: "MINI-01", status: "On Trip" },
  { id: "VAN-02", status: "On Trip" },
  { id: "TRK-08", status: "Maintenance" },
  { id: "VAN-07", status: "Available" },
  { id: "TRK-03", status: "Available" },
  { id: "MINI-04", status: "Maintenance" },
  { id: "VAN-09", status: "Available" },
  { id: "TRK-11", status: "Retired" },
];

const STATUS_BADGE_CLASS = {
  "Draft": "status-badge--draft",
  "Dispatched": "status-badge--dispatched",
  "On Trip": "status-badge--on-trip",
  "Completed": "status-badge--completed",
  "Cancelled": "status-badge--cancelled",
};

function StatusBadge({ status }) {
  return (
    <span className={`status-badge ${STATUS_BADGE_CLASS[status] || ""}`}>
      {status}
    </span>
  );
}

// --- Vehicle stat cards --------------------------------------------------
function StatCard({ label, value, accent }) {
  return (
    <div className={`stat-card stat-card--${accent}`}>
      <span className="stat-card__label">{label}</span>
      <span className="stat-card__value">{value}</span>
    </div>
  );
}

function VehicleStats({ vehicles }) {
  const total = vehicles.length;
  const active = vehicles.filter((v) => v.status !== "Retired").length;
  const available = vehicles.filter((v) => v.status === "Available").length;
  const onTrip = vehicles.filter((v) => v.status === "On Trip").length;
  const maintenance = vehicles.filter((v) => v.status === "Maintenance").length;

  return (
    <div className="vehicle-stats">
      <StatCard label="Active Vehicles" value={active} accent="neutral" />
      <StatCard label="Available Vehicles" value={available} accent="green" />
      <StatCard label="On Trip" value={onTrip} accent="blue" />
      <StatCard label="Vehicles in Maintenance" value={maintenance} accent="orange" />
      <StatCard label="Total Fleet" value={total} accent="neutral" />
    </div>
  );
}

// --- Route / progress bar 
function TripProgress({ status, progress, eta }) {
  if (status === "Draft") {
    return <span className="trip-progress trip-progress--muted">Awaiting dispatch</span>;
  }

  if (status === "Cancelled") {
    return <span className="trip-progress trip-progress--cancelled">Trip cancelled</span>;
  }

  if (status === "Completed") {
    return (
      <div className="trip-progress">
        <div className="route-bar">
          <span className="route-dot route-dot--start" />
          <span className="route-line">
            <span className="route-line__fill route-line__fill--complete" style={{ width: "100%" }} />
          </span>
          <span className="route-dot route-dot--end route-dot--end-complete" />
        </div>
        <span className="trip-progress__meta">Arrived</span>
      </div>
    );
  }

  const pct = Math.max(0, Math.min(100, progress ?? 0));

  return (
    <div className="trip-progress">
      <div className="route-bar">
        <span className="route-dot route-dot--start" />
        <span className="route-line">
          <span className="route-line__fill" style={{ width: `${pct}%` }} />
        </span>
        <span className="route-dot route-dot--end" />
      </div>
      <span className="trip-progress__meta">
        {pct}% &middot; ETA {eta}
      </span>
    </div>
  );
}

// --- Row actions -----------------------------------------------------------
// Which actions make sense depends on the trip's current stage:
//  - Draft        -> Dispatch, Edit, Cancel
//  - Dispatched    -> Dispatch (starts the trip / moves to On Trip), Edit, Cancel
//  - On Trip       -> Complete, Cancel
//  - Completed/Cancelled -> nothing (terminal states)
function TripActions({ trip, onDispatch, onEdit, onComplete, onCancel }) {
  const isTerminal = trip.status === "Completed" || trip.status === "Cancelled";
  const canDispatch = trip.status === "Draft" || trip.status === "Dispatched";
  const canComplete = trip.status === "On Trip";
  const canEdit = !isTerminal;
  const canCancel = !isTerminal;

  return (
    <div className="trip-actions">
       <button
  className="icon-btn"
  title={trip.status === "Draft" ? "Dispatch trip" : "Start trip"}
  disabled={!canDispatch}
  onClick={() => onDispatch(trip.id)}
>
  <Truck size={16} />
</button>

<button
  className="icon-btn"
  title="Edit trip"
  disabled={!canEdit}
  onClick={() => onEdit(trip)}
>
  <Pencil size={16} />
</button>

<button
  className="icon-btn"
  title="Mark completed"
  disabled={!canComplete}
  onClick={() => onComplete(trip.id)}
>
  <CheckCircle size={16} />
</button>

<button
  className="icon-btn icon-btn--danger"
  title="Cancel trip"
  disabled={!canCancel}
  onClick={() => onCancel(trip.id)}
>
  <XCircle size={16} />
</button>
    </div>
  );
}

// --- Toast / flash message ------------------------------------------------
// Fixed, self-dismissing banner used for validation errors like
// "vehicle already in use" that need to interrupt the user briefly
// without blocking the whole page like a modal would.
function Toast({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="toast toast--error">
      <AlertTriangle size={16} />
      <span>{message}</span>
      <button className="toast__close" onClick={onClose} aria-label="Dismiss">
        ×
      </button>
    </div>
  );
}

// --- Create / Edit Trip modal -------------------------------------------
// Shared by both flows: `initialTrip` is null when creating, populated
// when editing an existing trip.
function TripFormModal({ initialTrip, onClose, onSave }) {
  const isEdit = Boolean(initialTrip);
  const [vehicle, setVehicle] = useState(initialTrip?.vehicle === "--" ? "" : initialTrip?.vehicle || "");
  const [driver, setDriver] = useState(initialTrip?.driver === "--" ? "" : initialTrip?.driver || "");
  const [region, setRegion] = useState(initialTrip?.region || "North");

  function handleSubmit(e) {
    e.preventDefault();
    onSave({
      vehicle: vehicle.trim() || "--",
      driver: driver.trim() || "--",
      region,
    });
  }


  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>{isEdit ? `Edit ${initialTrip.id}` : "Create Trip"}</h2>
          <button className="modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <form className="modal__form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="field__label">Vehicle</span>
            <input
              className="field__input"
              placeholder="e.g. VAN-07"
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
            />
          </label>

          <label className="field">
            <span className="field__label">Driver</span>
            <input
              className="field__input"
              placeholder="e.g. Jamie"
              value={driver}
              onChange={(e) => setDriver(e.target.value)}
            />
          </label>

          <label className="field">
            <span className="field__label">Region</span>
            <select
              className="field__input"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
            >
              {REGION_OPTIONS.filter((r) => r !== "All").map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>

          {!isEdit && (
            <p className="field__hint">
              New trips start in <strong>Draft</strong>. Dispatch them once a vehicle and driver are confirmed.
            </p>
          )}

          <div className="modal__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              {isEdit ? "Save Changes" : "Create Trip"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// --- Trips page ----------------------------------------------------------
function Trips() {
  const [trips, setTrips] = useState(INITIAL_TRIPS);
  const [vehicles] = useState(INITIAL_VEHICLES);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [regionFilter, setRegionFilter] = useState("All");
  const [isCreateOpen, setCreateOpen] = useState(false);
  const [editingTrip, setEditingTrip] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  function showToast(message) {
    setToast(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3500);
  }

  const filteredTrips = useMemo(() => {
    return trips.filter((trip) => {
      const matchesSearch =
        search.trim() === "" ||
        trip.id.toLowerCase().includes(search.toLowerCase()) ||
        trip.vehicle.toLowerCase().includes(search.toLowerCase()) ||
        trip.driver.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || trip.status === statusFilter;
      const matchesRegion = regionFilter === "All" || trip.region === regionFilter;
      return matchesSearch && matchesStatus && matchesRegion;
    });
  }, [trips, search, statusFilter, regionFilter]);

  // A vehicle counts as "in use" if it's already tied to a trip that's
  // Dispatched or On Trip (Draft/Completed/Cancelled don't hold the vehicle).
  // `excludeTripId` lets edits ignore the trip being edited.
  function isVehicleInUse(vehicleId, excludeTripId) {
    if (!vehicleId || vehicleId === "--") return false;
    return trips.some(
      (t) =>
        t.id !== excludeTripId &&
        t.vehicle === vehicleId &&
        (t.status === "Dispatched" || t.status === "On Trip")
    );
  }

  function updateTrip(id, changes) {
    setTrips((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));
  }

  function handleCreateTrip({ vehicle, driver, region }) {
    if (isVehicleInUse(vehicle)) {
      showToast(`${vehicle} is already in use on another trip.`);
      return;
    }
    const nextId = `TR${String(trips.length + 1).padStart(3, "0")}`;
    setTrips((prev) => [
      { id: nextId, vehicle, driver, region, status: "Draft", eta: "Awaiting vehicle", progress: 0 },
      ...prev,
    ]);
    setCreateOpen(false);
  }

  function handleSaveEdit(changes) {
    if (isVehicleInUse(changes.vehicle, editingTrip.id)) {
      showToast(`${changes.vehicle} is already in use on another trip.`);
      return;
    }
    updateTrip(editingTrip.id, changes);
    setEditingTrip(null);
  }

  // Draft -> Dispatched -> On Trip. Reuses the same button so dispatch
  // crews don't need two separate controls for "confirm" vs "depart".
  function handleDispatch(id) {
    setTrips((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        if (t.status === "Draft") {
          return { ...t, status: "Dispatched", eta: "Pending pickup", progress: 5 };
        }
        if (t.status === "Dispatched") {
          return { ...t, status: "On Trip", eta: "Calculating...", progress: 10 };
        }
        return t;
      })
    );
  }

  function handleComplete(id) {
    updateTrip(id, { status: "Completed", progress: 100, eta: "--" });
  }

  

  function handleCancel(id) {
    updateTrip(id, { status: "Cancelled", eta: "--" });
  }

  return (
    <div className="app-shell">
      <Sidebar />

      <div className="app-main">
        <Navbar />

        <Toast message={toast} onClose={() => setToast(null)} />

        <div className="trips-page">
          <div className="trips-page__header">
            <h1>Trips</h1>
            <button
  className="btn btn--primary"
  onClick={() => setCreateOpen(true)}
>
  <Plus size={16} />
  <span>Create Trip</span>
</button>
          </div>

          <VehicleStats vehicles={vehicles} />

          <div className="trips-filters">
            <input
              className="trips-filters__search"
              placeholder="Search by trip, vehicle, or driver..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="trips-filters__select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  Status: {s}
                </option>
              ))}
            </select>

            <select
              className="trips-filters__select"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
            >
              {REGION_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  Region: {r}
                </option>
              ))}
            </select>
          </div>

          <div className="live-board">
            <div className="live-board__title">Live Board</div>

            <div className="trips-table">
              <div className="trips-table__row trips-table__row--head">
                <span>Trip</span>
                <span>Vehicle</span>
                <span>Driver</span>
                <span>Region</span>
                <span>Status</span>
                <span>Lifecycle</span>
                <span>Progress</span>
                <span>Actions</span>
              </div>

              {filteredTrips.length === 0 && (
                <div className="trips-table__empty">
                  No trips match these filters. Try clearing search or filters.
                </div>
              )}

              {filteredTrips.map((trip) => (
                <div className="trips-table__row" key={trip.id}>
                  <span className="trips-table__id">{trip.id}</span>
                  <span>{trip.vehicle}</span>
                  <span>{trip.driver}</span>
                  <span>{trip.region}</span>
                  <span>
                    <StatusBadge status={trip.status} />
                  </span>
                  <span>
                    <TripLifecycle status={trip.status} compact />
                  </span>
                  <span>
                    <TripProgress status={trip.status} progress={trip.progress} eta={trip.eta} />
                  </span>
                  <span>
                    <TripActions
                      trip={trip}
                      onDispatch={handleDispatch}
                      onEdit={setEditingTrip}
                      onComplete={handleComplete}
                      onCancel={handleCancel}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {isCreateOpen && (
        <TripFormModal onClose={() => setCreateOpen(false)} onSave={handleCreateTrip} />
      )}

      {editingTrip && (
        <TripFormModal
          initialTrip={editingTrip}
          onClose={() => setEditingTrip(null)}
          onSave={handleSaveEdit}
        />
      )}
    </div>
  );
}

export default Trips;
