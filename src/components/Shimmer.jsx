const Shimmer = () => {
  return (
    <main className="shimmer-main">
      <div className="shimmer-filter"></div>

      <div className="shimmer-title"></div>

      <div className="shimmer-container">
        {Array(8)
          .fill("")
          .map((_, index) => (
            <div className="shimmer-card" key={index}>
              <div className="shimmer-image"></div>

              <div className="shimmer-info">
                <div className="shimmer-heading"></div>
                <div className="shimmer-text"></div>
                <div className="shimmer-text short"></div>

                <div className="shimmer-details">
                  <div className="shimmer-small"></div>
                  <div className="shimmer-small"></div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </main>
  );
};

export default Shimmer;