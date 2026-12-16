// Helpers for calculating and formatting the summary metrics
// shown in the metric cards on the Search page.

export function average(values) {
  if (values.length === 0) return 0;
  const total = values.reduce((sum, value) => sum + value, 0);
  return total / values.length;
}

export function median(values) {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return (sorted[middle - 1] + sorted[middle]) / 2;
  }
  return sorted[middle];
}

// Formats a number in "en-US" style, e.g. 1234.5 -> "1,234.5".
export function formatNumber(value) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

// The four metrics reported in the cards. `field` is the property name
// in each dataset record, and `unit` is displayed next to the values.
export const METRICS = [
  { title: "App Usage Time", field: "App Usage Time (min/day)", unit: "Minutes" },
  { title: "Screen On Time", field: "Screen On Time (hours/day)", unit: "Hours" },
  { title: "Number of Apps Installed", field: "Number of Apps Installed", unit: "Apps" },
  { title: "Age", field: "Age", unit: "Years" },
];

// Calculates the average and median for every metric from a set of records.
export function calculateMetrics(records) {
  return METRICS.map((metric) => {
    const values = records
      .map((record) => Number(record[metric.field]))
      .filter((value) => !Number.isNaN(value));
    return {
      ...metric,
      average: average(values),
      median: median(values),
    };
  });
}
