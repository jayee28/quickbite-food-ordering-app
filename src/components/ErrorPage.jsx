import {
  Link,
  useRouteError,
} from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <main className="error-page">
      <div className="error-decoration error-circle-one"></div>
      <div className="error-decoration error-circle-two"></div>

      <section className="error-card">
        <div className="error-icon">🍽️</div>

        <p className="error-label">
          Oops! Order not found
        </p>

        <h1 className="error-code">
          {error?.status || 404}
        </h1>

        <h2 className="error-title">
          This page is off the menu
        </h2>

        <p className="error-message">
          The page you are looking for may have been
          moved, deleted, or never existed.
        </p>

        {error?.statusText && (
          <p className="error-details">
            {error.statusText}
          </p>
        )}

        <div className="error-actions">
          <Link to="/" className="error-home-btn">
            Back to Home
          </Link>

          <button
            className="error-back-btn"
            onClick={() => window.history.back()}
          >
            Go Back
          </button>
        </div>
      </section>
    </main>
  );
};

export default ErrorPage;