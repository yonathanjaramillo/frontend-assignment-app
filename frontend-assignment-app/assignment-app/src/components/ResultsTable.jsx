// Table of search results. Every property of each record gets its own
// column, and all text is left-aligned.
export default function ResultsTable({ records }) {
  if (records.length === 0) {
    return null;
  }

  const headers = Object.keys(records[0]);

  return (
    <div className="table-responsive shadow-sm">
      <table className="table table-striped table-hover align-middle mb-0">
        <thead className="table-dark">
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" className="text-start">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record["User ID"]}>
              {headers.map((header) => (
                <td key={header} className="text-start">
                  {record[header]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
