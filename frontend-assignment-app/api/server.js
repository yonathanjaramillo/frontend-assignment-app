// Backend API for the front-end assignment.
// Serves the User Mobile Device Behavior dataset at GET /api/data/search.
//
// Optional query parameters:
//   filterType - which field to search: "gender", "operatingSystem",
//                "model", or "behaviorclass"
//   keyword    - the value to match against that field
//
// With no keyword, all 700 records are returned (the filterType is ignored).
const express = require("express");
const records = require("./files/user-behavior-data.json");

const app = express();
const PORT = process.env.PORT || 3000;

// Maps the filterType query values to the field names in the dataset.
const FILTER_FIELDS = {
  gender: "Gender",
  operatingSystem: "Operating System",
  model: "Device Model",
  behaviorclass: "User Behavior Class",
};

function matchesKeyword(filterType, fieldValue, keyword) {
  const value = String(fieldValue).toLowerCase();
  const term = keyword.trim().toLowerCase();
  if (filterType === "model") {
    // Device models are searched by substring, e.g. "iphone" or "pixel".
    return value.includes(term);
  }
  // For gender / operating system / behavior class, match from the start of
  // the value so that searching "Male" does not also return "Female".
  return value.startsWith(term);
}

app.get("/api/data/search", (req, res) => {
  const { filterType, keyword } = req.query;

  let results = records;
  if (keyword && keyword.trim() !== "") {
    const field = FILTER_FIELDS[filterType];
    if (!field) {
      return res.status(400).json({
        error: `Invalid filterType "${filterType}". Valid options are: ${Object.keys(
          FILTER_FIELDS
        ).join(", ")}`,
      });
    }
    results = records.filter((record) =>
      matchesKeyword(filterType, record[field], keyword)
    );
  }

  // A short delay so the front end's loading states are visible.
  setTimeout(() => res.json(results), 500);
});

app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`);
  console.log(`Loaded ${records.length} records. Try GET /api/data/search`);
});
