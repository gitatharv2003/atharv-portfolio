import { salesMetrics } from "../data/projects";

export default function SalesSnapshot() {
  const [revenue, profit, margin, quantity, orders] = salesMetrics;
  return (
    <figure className="sales-snapshot">
      <figcaption className="snapshot-heading">
        <p className="meta-label">POWER BI / SALES PROJECT</p>
        <h2>Sales overview.</h2>
      </figcaption>
      <div className="snapshot-totals">
        {[revenue, profit].map((metric) => (
          <div
            className={`snapshot-total snapshot-${metric.id}`}
            key={metric.id}
          >
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </div>
        ))}
      </div>
      <div
        className="comparison-chart"
        role="img"
        aria-label="Total revenue 645K and gross profit 296K. Bars compare the two reported project totals."
      >
        {[revenue, profit].map((metric) => (
          <div key={metric.id}>
            <div className="comparison-row-label">
              <span>{metric.id === "revenue" ? "Revenue" : metric.label}</span>
            </div>
            <div className="comparison-track">
              <div
                className={metric.id === "revenue" ? "revenue-comparison" : ""}
                style={{ width: `${(100 * metric.amount) / revenue.amount}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="snapshot-secondary">
        {[margin, orders, quantity].map((metric) => (
          <div key={metric.id}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}
