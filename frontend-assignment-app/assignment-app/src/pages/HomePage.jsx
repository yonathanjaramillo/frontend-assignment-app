import { Link } from "react-router-dom";

// Home page: explains the dataset behind this application.
// The text content comes from dataset-information.txt in the starter repo.
export default function HomePage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-9">
          <h1 className="display-5 fw-bold mb-3">
            Mobile Device Usage and User Behavior Dataset
          </h1>
          <p className="lead">
            This dataset provides a comprehensive analysis of mobile device
            usage patterns and user behavior classification. It contains 700
            samples of user data, including metrics such as app usage time,
            screen-on time, battery drain, and data consumption. Each entry
            is categorized into one of five user behavior classes, ranging
            from light to extreme usage, allowing for insightful analysis and
            modeling.
          </p>
          <p>
            Sourced from this Kaggle dataset:{" "}
            <a
              href="https://www.kaggle.com/datasets/valakhorasani/mobile-device-usage-and-user-behavior-dataset"
              target="_blank"
              rel="noreferrer"
            >
              Mobile Device Usage and User Behavior Dataset on Kaggle
            </a>
          </p>

          <h2 className="h3 fw-bold mt-5 mb-3">Key Features</h2>
          <ul className="list-group list-group-flush shadow-sm">
            <li className="list-group-item">
              <strong>User ID:</strong> Unique identifier for each user.
            </li>
            <li className="list-group-item">
              <strong>Device Model:</strong> Model of the user's smartphone.
            </li>
            <li className="list-group-item">
              <strong>Operating System:</strong> The OS of the device (iOS or
              Android).
            </li>
            <li className="list-group-item">
              <strong>App Usage Time:</strong> Daily time spent on mobile
              applications, measured in minutes.
            </li>
            <li className="list-group-item">
              <strong>Screen On Time:</strong> Average hours per day the
              screen is active.
            </li>
            <li className="list-group-item">
              <strong>Battery Drain:</strong> Daily battery consumption in
              mAh.
            </li>
            <li className="list-group-item">
              <strong>Number of Apps Installed:</strong> Total apps available
              on the device.
            </li>
            <li className="list-group-item">
              <strong>Data Usage:</strong> Daily mobile data consumption in
              megabytes.
            </li>
            <li className="list-group-item">
              <strong>Age:</strong> Age of the user.
            </li>
            <li className="list-group-item">
              <strong>Gender:</strong> Gender of the user (Male or Female).
            </li>
            <li className="list-group-item">
              <strong>User Behavior Class:</strong> Classification of user
              behavior based on usage patterns (1 to 5).
            </li>
          </ul>

          <div className="mt-5">
            <Link to="/search" className="btn btn-primary btn-lg">
              Search Through Dataset
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
