import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import SearchPage from "./pages/SearchPage.jsx";

// Root component. The search results state lives here, above the routes,
// so navigating to the Home page and back does not clear the results.
export default function App() {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  async function handleSearch(filterType, keyword) {
    setIsLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ filterType, keyword });
      const response = await fetch(`/api/data/search?${params.toString()}`);
      if (!response.ok) {
        let message = `Request failed with status ${response.status}`;
        try {
          const body = await response.json();
          if (body.error) message = body.error;
        } catch {
          // Keep the status-based message if the body is not JSON.
        }
        throw new Error(message);
      }
      const data = await response.json();
      setRecords(data);
      setHasSearched(true);
    } catch (err) {
      setRecords([]);
      setHasSearched(true);
      setError(
        `Error retrieving search results: ${err.message}. ` +
          "Make sure the api program is running (npm run api in the api folder)."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/search"
          element={
            <SearchPage
              records={records}
              isLoading={isLoading}
              error={error}
              hasSearched={hasSearched}
              onSearch={handleSearch}
            />
          }
        />
      </Routes>
    </>
  );
}
