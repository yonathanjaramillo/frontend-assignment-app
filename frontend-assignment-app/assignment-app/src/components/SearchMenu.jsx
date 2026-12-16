import { useState } from "react";

// The fields a user can run a keyword search against. The `value` is sent
// to the api as the filterType query parameter.
const filterTypeOptions = [
  { value: "gender", label: "Gender" },
  { value: "operatingSystem", label: "Operating System" },
  { value: "model", label: "Device Model" },
  { value: "behaviorclass", label: "User Behavior Class" },
];

// Search form: choose a field, type a keyword, and click Search.
// Searching with an empty keyword returns every record in the dataset.
export default function SearchMenu({ onSearch, isLoading }) {
  const [filterType, setFilterType] = useState(filterTypeOptions[0].value);
  const [keyword, setKeyword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(filterType, keyword);
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="row g-3 align-items-end">
        <div className="col-md-4 col-lg-3">
          <label htmlFor="filterType" className="form-label fw-bold">
            Filter Type
          </label>
          <select
            id="filterType"
            className="form-select"
            value={filterType}
            onChange={(event) => setFilterType(event.target.value)}
          >
            {filterTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-5 col-lg-4">
          <label htmlFor="keyword" className="form-label fw-bold">
            Search Keyword
          </label>
          <input
            id="keyword"
            type="text"
            className="form-control"
            placeholder="Type a keyword, e.g. Female, iOS, iPhone, 5"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
        </div>
        <div className="col-md-3 col-lg-2">
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isLoading}
          >
            {isLoading ? "Searching..." : "Search"}
          </button>
        </div>
      </div>
      <div className="form-text mt-2">
        Leave the keyword empty and click Search to display all 700 records.
      </div>
    </form>
  );
}
