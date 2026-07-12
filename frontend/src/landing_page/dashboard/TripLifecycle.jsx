import "./TripLifecycle.css";

// Order of the lifecycle. Keys must match the `status` values used
// elsewhere in the app (Trips.jsx, backend trip records, etc).
const STAGES = [
  { key: "Draft", label: "Draft" },
  { key: "Dispatched", label: "Dispatched" },
  { key: "On Trip", label: "On Trip" },
  { key: "Completed", label: "Completed" },
];

// Cancelled is a terminal state that can happen from any stage,
// so it's handled separately instead of living in the linear STAGES array.
const CANCELLED = "Cancelled";

function stageIndex(status) {
  const idx = STAGES.findIndex((s) => s.key === status);
  return idx === -1 ? 0 : idx;
}

/**
 * TripLifecycle
 * Horizontal stepper showing where a trip is in its lifecycle.
 *
 * Props:
 *  - status: one of "Draft" | "Dispatched" | "On Trip" | "Completed" | "Cancelled"
 *  - compact: renders a smaller inline version for table rows
 */
function TripLifecycle({ status = "Draft", compact = false }) {
  if (status === CANCELLED) {
    return (
      <div className={`trip-lifecycle trip-lifecycle--cancelled ${compact ? "trip-lifecycle--compact" : ""}`}>
        <span className="trip-lifecycle__dot trip-lifecycle__dot--cancelled" />
        <span className="trip-lifecycle__cancelled-label">Cancelled</span>
      </div>
    );
  }

  const currentIndex = stageIndex(status);

  return (
    <div className={`trip-lifecycle ${compact ? "trip-lifecycle--compact" : ""}`}>
      {STAGES.map((stage, i) => {
        const isComplete = i < currentIndex;
        const isCurrent = i === currentIndex;
        const isUpcoming = i > currentIndex;

        return (
          <div className="trip-lifecycle__step" key={stage.key}>
            <div className="trip-lifecycle__marker-wrap">
              <span
                className={
                  "trip-lifecycle__dot" +
                  (isComplete ? " trip-lifecycle__dot--complete" : "") +
                  (isCurrent ? " trip-lifecycle__dot--current" : "") +
                  (isUpcoming ? " trip-lifecycle__dot--upcoming" : "")
                }
              />
              {i < STAGES.length - 1 && (
                <span
                  className={
                    "trip-lifecycle__line" +
                    (isComplete ? " trip-lifecycle__line--complete" : "")
                  }
                />
              )}
            </div>
            {!compact && (
              <span
                className={
                  "trip-lifecycle__label" +
                  (isCurrent ? " trip-lifecycle__label--current" : "")
                }
              >
                {stage.label}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default TripLifecycle;
