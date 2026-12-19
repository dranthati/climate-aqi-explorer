import { useMemo, useState } from "react";
import { locations, regions } from "./data/locations";
import { getAqiStatus, getAqiWidth } from "./utils";

function Icon({ name }) {
  const paths = {
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    wind: <><path d="M3 8h13a3 3 0 1 0-3-3M2 12h18a2 2 0 1 1-2 2M4 16h9a2 2 0 1 1-2 2" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
    droplet: <><path d="M12 2.5S5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5Z" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    arrow: <><path d="M5 12h14m-6-6 6 6-6 6" /></>
  };
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function AqiBadge({ value }) {
  const status = getAqiStatus(value);
  return <span className={`aqi-badge ${status.tone}`}>{status.label}</span>;
}

function TrendChart({ values, compact = false }) {
  const max = Math.max(...values, 100);
  const min = Math.min(...values);
  const points = values.map((v, i) => {
    const x = 4 + (i * 92) / (values.length - 1);
    const y = 34 - ((v - min) / Math.max(max - min, 1)) * 25;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg className={`trend-chart ${compact ? "compact" : ""}`} viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label="Seven point AQI trend">
      <path d={`M ${points.replaceAll(" ", " L ")}`} fill="none" stroke="#3B9C88" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
      {values.map((v, i) => {
        const x = 4 + (i * 92) / (values.length - 1);
        const y = 34 - ((v - min) / Math.max(max - min, 1)) * 25;
        return <circle key={i} cx={x} cy={y} r="1.5" fill="#3B9C88" />;
      })}
    </svg>
  );
}

function Metric({ icon, label, value, unit }) {
  return (
    <div className="metric-tile">
      <div className="metric-icon"><Icon name={icon} /></div>
      <div><div className="metric-label">{label}</div><div className="metric-value">{value}<small>{unit}</small></div></div>
    </div>
  );
}

function LocationCard({ item, onCompare, selected }) {
  const status = getAqiStatus(item.aqi);
  return (
    <article className="location-card h-100">
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <div className="location-region">{item.region}</div>
          <h3>{item.flag} {item.city}</h3>
          <div className="location-country">{item.country}</div>
        </div>
        <button className={`compare-toggle ${selected ? "selected" : ""}`} onClick={() => onCompare(item.id)} aria-label={`${selected ? "Remove" : "Add"} ${item.city} ${selected ? "from" : "to"} comparison`}>
          {selected ? "Added" : <><Icon name="plus" /> Compare</>}
        </button>
      </div>
      <div className="card-aqi-row">
        <div><div className="aqi-number">{item.aqi}</div><div className="metric-label">US AQI</div></div>
        <div className="text-end"><AqiBadge value={item.aqi} /><div className="small muted mt-2">{status.advice}</div></div>
      </div>
      <div className="aqi-track"><span className={status.tone} style={{ width: getAqiWidth(item.aqi) }} /></div>
      <div className="d-flex justify-content-between trend-caption"><span>7-day AQI trend</span><span>Latest: {item.aqi}</span></div>
      <TrendChart values={item.trend} compact />
      <div className="card-divider" />
      <div className="row g-3">
        <div className="col-4"><div className="mini-label">Temperature</div><div className="mini-value">{item.temperature}°C</div></div>
        <div className="col-4"><div className="mini-label">Humidity</div><div className="mini-value">{item.humidity}%</div></div>
        <div className="col-4"><div className="mini-label">Wind</div><div className="mini-value">{item.wind} km/h</div></div>
      </div>
    </article>
  );
}

function ComparePanel({ items, onRemove }) {
  if (!items.length) return null;
  return (
    <section className="compare-panel mb-4" id="comparison">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div><div className="eyebrow">SIDE-BY-SIDE VIEW</div><h2 className="section-title mb-0">Location comparison <span className="compare-count">{items.length}/3</span></h2></div>
        <span className="small muted">Select up to three locations</span>
      </div>
      <div className="table-responsive">
        <table className="table compare-table align-middle mb-0">
          <thead><tr><th>Indicator</th>{items.map((x) => <th key={x.id}>{x.flag} {x.city}<button className="remove-location" onClick={() => onRemove(x.id)} aria-label={`Remove ${x.city}`}><Icon name="close" /></button></th>)}</tr></thead>
          <tbody>
            <tr><td>Air quality (US AQI)</td>{items.map(x => <td key={x.id}><strong className="compare-aqi">{x.aqi}</strong><br/><AqiBadge value={x.aqi} /></td>)}</tr>
            <tr><td>Temperature</td>{items.map(x => <td key={x.id}>{x.temperature}°C</td>)}</tr>
            <tr><td>Humidity</td>{items.map(x => <td key={x.id}>{x.humidity}%</td>)}</tr>
            <tr><td>Wind speed</td>{items.map(x => <td key={x.id}>{x.wind} km/h</td>)}</tr>
            <tr><td>Conditions</td>{items.map(x => <td key={x.id}>{x.condition}</td>)}</tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All regions");
  const [sort, setSort] = useState("name");
  const [selected, setSelected] = useState(["delhi", "london"]);
  const [activeTab, setActiveTab] = useState("overview");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return locations
      .filter(x => region === "All regions" || x.region === region)
      .filter(x => !q || `${x.city} ${x.country} ${x.region}`.toLowerCase().includes(q))
      .sort((a, b) => sort === "aqi" ? a.aqi - b.aqi : a.city.localeCompare(b.city));
  }, [query, region, sort]);

  const compared = selected.map(id => locations.find(x => x.id === id)).filter(Boolean);
  const toggleCompare = (id) => {
    setSelected(current => current.includes(id) ? current.filter(x => x !== id) : current.length < 3 ? [...current, id] : current);
    setActiveTab("compare");
  };
  const avgAqi = Math.round(locations.reduce((sum, x) => sum + x.aqi, 0) / locations.length);

  return (
    <div className="app-shell">
      <nav className="navbar navbar-expand-lg topbar">
        <div className="container-xl">
          <a className="navbar-brand d-flex align-items-center gap-2" href="#">
            <span className="brand-mark"><Icon name="globe" /></span>
            <span>atmosphere<span className="brand-period">.</span><small>CLIMATE & AIR QUALITY</small></span>
          </a>
          <div className="ms-auto d-flex align-items-center gap-3">
            <span className="nav-status"><span className="status-dot" /> Global explorer</span>
            <a className="nav-link-small d-none d-sm-inline" href="#about">About this dashboard</a>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div className="container-xl hero-inner">
          <div className="eyebrow hero-eyebrow">A CLEARER VIEW OF OUR PLANET</div>
          <div className="row align-items-end g-4">
            <div className="col-lg-8">
              <h1>Understand the air.<br/><em>Compare the climate.</em></h1>
              <p className="hero-copy">Explore air quality and local climate indicators across cities and regions — all in one place.</p>
            </div>
            <div className="col-lg-4">
              <div className="global-summary">
                <div className="summary-label">DEMO GLOBAL SNAPSHOT</div>
                <div className="summary-number">{avgAqi}<span> avg. AQI</span></div>
                <div className="summary-foot">Across {locations.length} sample cities <span>•</span> Illustrative dataset</div>
              </div>
            </div>
          </div>
          <div className="hero-rule"><span /></div>
          <div className="hero-bottom"><span><Icon name="globe" /> Explore by city or region</span><span><Icon name="wind" /> Air quality index</span><span><Icon name="sun" /> Climate indicators</span></div>
        </div>
      </header>

      <main className="container-xl main-content">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 section-heading">
          <div><div className="eyebrow">GLOBAL CONDITIONS</div><h2 className="section-title">Browse locations</h2><p className="section-subtitle">Find a place, review its indicators, and add it to your comparison.</p></div>
          <div className="view-switch" role="tablist" aria-label="Dashboard view">
            <button className={activeTab === "overview" ? "active" : ""} onClick={() => setActiveTab("overview")}>Explore</button>
            <button className={activeTab === "compare" ? "active" : ""} onClick={() => { setActiveTab("compare"); document.getElementById("comparison")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>Compare <span>{selected.length}</span></button>
          </div>
        </div>

        <div className="filter-bar row g-2 align-items-center mb-4">
          <div className="col-lg-5 col-md-6">
            <label className="visually-hidden" htmlFor="search-location">Search city, country or region</label>
            <div className="search-wrap"><span className="search-symbol">⌕</span><input id="search-location" className="form-control" placeholder="Search city, country or region..." value={query} onChange={e => setQuery(e.target.value)} /></div>
          </div>
          <div className="col-lg-3 col-md-3">
            <label className="visually-hidden" htmlFor="region-filter">Filter by region</label>
            <select id="region-filter" className="form-select" value={region} onChange={e => setRegion(e.target.value)}>{regions.map(x => <option key={x}>{x}</option>)}</select>
          </div>
          <div className="col-lg-2 col-md-3">
            <label className="visually-hidden" htmlFor="sort-filter">Sort locations</label>
            <select id="sort-filter" className="form-select" value={sort} onChange={e => setSort(e.target.value)}><option value="name">Sort: A–Z</option><option value="aqi">Sort: Lowest AQI</option></select>
          </div>
          <div className="col-lg-2 text-lg-end"><span className="results-count">{filtered.length} locations</span></div>
        </div>

        {activeTab === "compare" && <ComparePanel items={compared} onRemove={id => setSelected(s => s.filter(x => x !== id))} />}
        {activeTab === "compare" && compared.length === 0 && <div className="empty-state mb-4">Choose locations below to start comparing them.</div>}

        <div className="d-flex justify-content-between align-items-center mb-3"><h2 className="grid-title">City conditions <span>{filtered.length}</span></h2><div className="small muted">Select up to 3 for comparison</div></div>
        <div className="row g-3">
          {filtered.map(item => <div className="col-xl-3 col-md-6" key={item.id}><LocationCard item={item} onCompare={toggleCompare} selected={selected.includes(item.id)} /></div>)}
          {filtered.length === 0 && <div className="col-12"><div className="empty-state">No locations match your search. Try another city or region.</div></div>}
        </div>

        <section className="insight-strip mt-4">
          <div className="insight-icon"><Icon name="wind" /></div>
          <div><div className="eyebrow">READING THE AQI</div><strong>Lower numbers generally indicate cleaner air.</strong><p>Compare the AQI category as well as the number. AQI scales and reporting methods can vary by provider and country.</p></div>
          <div className="aqi-legend"><span><i className="legend-good" />Good 0–50</span><span><i className="legend-moderate" />Moderate 51–100</span><span><i className="legend-high" />Unhealthy 151+</span></div>
        </section>

        <section className="about-section" id="about">
          <div className="eyebrow">ABOUT THE EXPERIENCE</div>
          <h2 className="section-title">A useful starting point for global comparison.</h2>
          <p>This front-end demonstration brings together air quality and selected weather indicators in a consistent interface. The included figures are sample values for demonstrating browsing, filtering, and comparison — they are not live measurements or official forecasts.</p>
          <div className="data-note"><strong>Data note</strong><span>For production use, connect a trusted weather and air-quality data provider, display its source and timestamp, and confirm the AQI standard used for every location.</span></div>
        </section>
      </main>

      <footer className="footer"><div className="container-xl d-flex flex-wrap justify-content-between gap-2"><span>© 2026 Atmosphere Explorer</span><span>Designed for clarity · Sample data, not live environmental advice</span></div></footer>
    </div>
  );
}
