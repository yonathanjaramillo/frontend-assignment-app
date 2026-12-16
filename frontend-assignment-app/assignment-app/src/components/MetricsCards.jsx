import { formatNumber } from "../utils/metrics.js";

// Four cards showing the average and median of each metric,
// calculated from the records returned by the most recent search.
export default function MetricsCards({ metrics }) {
  return (
    <div className="row g-3 mb-4">
      {metrics.map((metric) => (
        <div className="col-md-6 col-xl-3" key={metric.field}>
          <div className="card h-100 shadow-sm">
            <div className="card-header bg-primary text-white fw-bold">
              {metric.title}
            </div>
            <div className="card-body">
              <p className="card-text mb-2">
                <span className="text-muted">Average:</span>{" "}
                <span className="fs-5 fw-bold">
                  {formatNumber(metric.average)} {metric.unit}
                </span>
              </p>
              <p className="card-text mb-0">
                <span className="text-muted">Median:</span>{" "}
                <span className="fs-5 fw-bold">
                  {formatNumber(metric.median)} {metric.unit}
                </span>
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
