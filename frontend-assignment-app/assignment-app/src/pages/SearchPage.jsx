import SearchMenu from "../components/SearchMenu.jsx";
import MetricsCards from "../components/MetricsCards.jsx";
import ResultsTable from "../components/ResultsTable.jsx";
import { calculateMetrics } from "../utils/metrics.js";

// Search page: search menu, record-count message, metric cards, and the
// results table. The search state itself lives in App so that results are
// kept when navigating to the Home page and back.
export default function SearchPage({ records, isLoading, error, hasSearched, onSearch }) {
  const metrics = calculateMetrics(records);

  let statusMessage;
  if (isLoading) {
    statusMessage = "Loading...";
  } else if (records.length === 0) {
    statusMessage = "No Records To Display";
  } else {
    statusMessage = `Displaying ${records.length} Records`;
  }

  return (
    <div className="container-fluid px-4 py-4">
      <h1 className="h2 fw-bold mb-4">Search Through Dataset</h1>

      <SearchMenu onSearch={onSearch} isLoading={isLoading} />

      <p className="fs-5 fw-semibold" aria-live="polite">
        {statusMessage}
      </p>

      {error && (
        <p className="fw-bold" style={{ color: "red" }}>
          {error}
        </p>
      )}

      {isLoading ? (
        <div className="d-flex align-items-center gap-2 py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <span className="fs-5">Loading Records...</span>
        </div>
      ) : (
        hasSearched &&
        records.length > 0 && (
          <>
            <MetricsCards metrics={metrics} />
            <ResultsTable records={records} />
          </>
        )
      )}
    </div>
  );
}
