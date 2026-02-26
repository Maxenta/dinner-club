import { useState, useEffect, useRef } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500&display=swap');`;

const styles = `
  ${FONTS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; }
  .app { min-height: 100vh; background: #f5f0e8; }
  .header { background: #1a1008; color: #f5f0e8; padding: 28px 40px; display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #b8860b; }
  .header-left h1 { font-family: 'Playfair Display', serif; font-size: 2rem; font-weight: 700; }
  .header-left p { font-size: 0.8rem; color: #b8860b; letter-spacing: 0.15em; text-transform: uppercase; margin-top: 2px; }
  .stat-pills { display: flex; gap: 20px; }
  .stat-pill { text-align: center; border: 1px solid rgba(184,134,11,0.4); padding: 8px 18px; border-radius: 2px; }
  .stat-pill .num { font-family: 'Playfair Display', serif; font-size: 1.5rem; color: #d4a843; display: block; }
  .stat-pill .lbl { font-size: 0.68rem; color: #999; letter-spacing: 0.12em; text-transform: uppercase; }
  .tab-nav { background: #1a1008; display: flex; padding: 0 40px; border-top: 1px solid rgba(255,255,255,0.05); }
  .tab-btn { background: none; border: none; cursor: pointer; color: #888; font-family: 'DM Sans', sans-serif; font-size: 0.82rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 12px 20px; border-bottom: 2px solid transparent; transition: all 0.2s; }
  .tab-btn:hover { color: #f5f0e8; }
  .tab-btn.active { color: #d4a843; border-bottom-color: #d4a843; }
  .main { max-width: 1200px; margin: 0 auto; padding: 40px 24px; }
  .top-bar { display: flex; gap: 12px; margin-bottom: 32px; align-items: center; flex-wrap: wrap; }
  .search-input { flex: 1; min-width: 200px; padding: 10px 16px; border: 1.5px solid #d4c4a0; background: #fff; font-family: 'DM Sans', sans-serif; font-size: 0.9rem; color: #1a1008; border-radius: 2px; outline: none; transition: border-color 0.2s; }
  .search-input:focus { border-color: #b8860b; }
  .btn { padding: 10px 20px; font-family: 'DM Sans', sans-serif; font-size: 0.85rem; font-weight: 500; border-radius: 2px; cursor: pointer; transition: all 0.2s; border: none; }
  .btn-primary { background: #1a1008; color: #f5f0e8; letter-spacing: 0.05em; }
  .btn-primary:hover { background: #b8860b; }
  .btn-outline { background: transparent; border: 1.5px solid #1a1008; color: #1a1008; }
  .btn-outline:hover { background: #1a1008; color: #f5f0e8; }
  .btn-ghost { background: transparent; color: #888; padding: 6px 10px; font-size: 0.8rem; }
  .btn-ghost:hover { color: #1a1008; }
  .btn-danger { background: #8b2020; color: white; padding: 6px 12px; font-size: 0.8rem; }
  .btn-danger:hover { background: #a82828; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px; }
  .card { background: #fff; border: 1px solid #e8dcc8; border-radius: 2px; overflow: hidden; transition: box-shadow 0.2s, transform 0.2s; cursor: pointer; }
  .card:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.10); transform: translateY(-2px); }
  .card-accent { height: 4px; background: linear-gradient(90deg, #b8860b, #d4a843); }
  .card-body { padding: 20px; }
  .card-meta { font-size: 0.72rem; color: #b8860b; letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 6px; font-weight: 500; }
  .card-name { font-family: 'Playfair Display', serif; font-size: 1.3rem; font-weight: 700; color: #1a1008; margin-bottom: 6px; }
  .card-location { font-size: 0.82rem; color: #777; margin-bottom: 12px; }
  .card-rating { display: flex; gap: 2px; margin-bottom: 12px; }
  .star { font-size: 1rem; color: #d4c4a0; }
  .star.filled { color: #b8860b; }
  .card-note { font-size: 0.82rem; color: #555; line-height: 1.5; font-style: italic; border-left: 2px solid #e8dcc8; padding-left: 10px; margin-bottom: 12px; }
  .attendee-tags { display: flex; flex-wrap: wrap; gap: 4px; }
  .tag { background: #f5f0e8; border: 1px solid #e8dcc8; padding: 3px 8px; border-radius: 20px; font-size: 0.72rem; color: #555; font-weight: 500; }
  .card-footer { padding: 10px 20px; background: #faf7f2; border-top: 1px solid #f0e8d8; display: flex; justify-content: flex-end; gap: 8px; }
  .map-wrapper { border-radius: 2px; overflow: hidden; border: 1px solid #e8dcc8; }
  .map-header { padding: 16px 20px; background: #faf7f2; border-bottom: 1px solid #e8dcc8; display: flex; justify-content: space-between; align-items: center; }
  .map-header h3 { font-family: 'Playfair Display', serif; font-size: 1.1rem; color: #1a1008; }
  .map-header p { font-size: 0.78rem; color: #999; }
  .map-notice { padding: 10px 16px; font-size: 0.8rem; display: flex; align-items: center; gap: 8px; margin-bottom: 8px; border-radius: 2px; }
  .map-notice.info { background: #e3f2fd; color: #1565c0; }
  .map-notice.warn { background: #fff8e1; color: #7a5c00; }
  #dinner-map { height: 520px; width: 100%; }
  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(2px); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; }
  .modal { background: #fff; width: 100%; max-width: 560px; max-height: 90vh; overflow-y: auto; border-radius: 2px; box-shadow: 0 24px 80px rgba(0,0,0,0.3); }
  .modal-header { background: #1a1008; padding: 20px 24px; color: #f5f0e8; display: flex; justify-content: space-between; align-items: center; }
  .modal-header h2 { font-family: 'Playfair Display', serif; font-size: 1.3rem; font-style: italic; }
  .modal-close { background: none; border: none; color: #f5f0e8; font-size: 1.4rem; cursor: pointer; opacity: 0.7; padding: 0 4px; }
  .modal-close:hover { opacity: 1; }
  .modal-body { padding: 24px; }
  .form-group { margin-bottom: 18px; }
  .form-label { display: block; font-size: 0.75rem; font-weight: 500; color: #555; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 6px; }
  .form-hint { font-size: 0.72rem; color: #aaa; margin-top: 4px; }
  .form-input, .form-textarea { width: 100%; padding: 10px 12px; border: 1.5px solid #e0d4bc; background: #faf7f2; font-family: 'DM Sans', sans-serif; font-size: 0.9rem; color: #1a1008; border-radius: 2px; outline: none; transition: border-color 0.2s; }
  .form-input:focus, .form-textarea:focus { border-color: #b8860b; background: #fff; }
  .form-textarea { resize: vertical; min-height: 80px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .star-select { display: flex; gap: 4px; }
  .star-btn { background: none; border: none; font-size: 1.4rem; cursor: pointer; color: #d4c4a0; transition: color 0.1s, transform 0.1s; padding: 2px; }
  .star-btn.active { color: #b8860b; }
  .star-btn:hover { transform: scale(1.2); color: #b8860b; }
  .attendee-input-row { display: flex; gap: 8px; }
  .attendee-list { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .attendee-chip { background: #f5f0e8; border: 1px solid #e0d4bc; border-radius: 20px; padding: 4px 10px; font-size: 0.78rem; display: flex; align-items: center; gap: 5px; }
  .chip-remove { background: none; border: none; cursor: pointer; color: #aaa; font-size: 1rem; line-height: 1; padding: 0; }
  .chip-remove:hover { color: #8b2020; }
  .modal-footer { padding: 16px 24px; border-top: 1px solid #f0e8d8; display: flex; justify-content: flex-end; gap: 10px; }
  .empty-state { text-align: center; padding: 80px 20px; color: #aaa; }
  .empty-state .big { font-size: 3rem; margin-bottom: 16px; }
  .empty-state h3 { font-family: 'Playfair Display', serif; font-size: 1.5rem; color: #555; margin-bottom: 8px; }
  .filter-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px; align-items: center; }
  .filter-chip { padding: 5px 12px; border-radius: 20px; border: 1.5px solid #d4c4a0; background: transparent; color: #777; font-size: 0.78rem; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.15s; }
  .filter-chip.active { background: #1a1008; border-color: #1a1008; color: #f5f0e8; }
  .sort-label { font-size: 0.75rem; color: #999; letter-spacing: 0.1em; text-transform: uppercase; }
  @media (max-width: 640px) {
    .header { padding: 20px 16px; flex-direction: column; align-items: flex-start; gap: 16px; }
    .tab-nav { padding: 0 16px; }
    .main { padding: 24px 12px; }
    .form-row { grid-template-columns: 1fr; }
    #dinner-map { height: 360px; }
  }
`;

const STORAGE_KEY = "dinner-club-leuven-v2";
const SORT_OPTIONS = ["newest", "oldest", "rating ↓", "rating ↑", "name A–Z"];

function useLeaflet() {
  const [ready, setReady] = useState(!!window.L);
  useEffect(() => {
    if (window.L) return;
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
    document.head.appendChild(css);
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
    script.onload = () => setReady(true);
    document.head.appendChild(script);
  }, []);
  return ready;
}

async function nominatim(restaurant, location) {
  const q = encodeURIComponent(`${restaurant}, ${location || "Leuven"}, Belgium`);
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1&countrycodes=be`,
      { headers: { "Accept-Language": "en", "User-Agent": "DinnerClubTracker/1.0" } }
    );
    const data = await res.json();
    if (data[0]) return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
  } catch {}
  return null;
}

function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="star-select">
      {[1,2,3,4,5].map(n => (
        <button key={n} type="button"
          className={`star-btn ${n <= (hover || value) ? "active" : ""}`}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}>★</button>
      ))}
    </div>
  );
}

function RatingDisplay({ value }) {
  return (
    <div className="card-rating">
      {[1,2,3,4,5].map(n => <span key={n} className={`star ${n <= value ? "filled" : ""}`}>★</span>)}
    </div>
  );
}

function EntryModal({ entry, onClose, onSave }) {
  const blank = { id: null, restaurant: "", location: "Leuven", date: "", cuisine: "", rating: 0, notes: "", attendees: [], coords: null };
  const [form, setForm] = useState(entry ? { ...entry } : blank);
  const [person, setPerson] = useState("");
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const addPerson = () => {
    const n = person.trim();
    if (n && !form.attendees.includes(n)) set("attendees", [...form.attendees, n]);
    setPerson("");
  };
  const save = () => { if (!form.restaurant.trim()) return; onSave({ ...form, id: form.id || Date.now() }); };
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2>{entry ? "Edit Edition" : "Add New Edition"}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Restaurant Name *</label>
            <input className="form-input" value={form.restaurant} onChange={e => set("restaurant", e.target.value)} placeholder="e.g. Den Bengel" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Date</label>
              <input className="form-input" type="date" value={form.date} onChange={e => set("date", e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">City / Location</label>
              <input className="form-input" value={form.location} onChange={e => { set("location", e.target.value); set("coords", null); }} placeholder="e.g. Leuven" />
              <p className="form-hint">Used to pin the restaurant on the map</p>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Cuisine</label>
              <input className="form-input" value={form.cuisine} onChange={e => set("cuisine", e.target.value)} placeholder="e.g. Belgian, Italian…" />
            </div>
            <div className="form-group">
              <label className="form-label">Rating</label>
              <StarRating value={form.rating} onChange={v => set("rating", v)} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Notes / Highlights</label>
            <textarea className="form-textarea" value={form.notes} onChange={e => set("notes", e.target.value)} placeholder="Memorable dishes, atmosphere…" />
          </div>
          <div className="form-group">
            <label className="form-label">Who was there?</label>
            <div className="attendee-input-row">
              <input className="form-input" value={person}
                onChange={e => setPerson(e.target.value)}
                onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addPerson())}
                placeholder="Type a name and press Enter" />
              <button className="btn btn-outline" onClick={addPerson} type="button">Add</button>
            </div>
            {form.attendees.length > 0 && (
              <div className="attendee-list">
                {form.attendees.map(a => (
                  <span key={a} className="attendee-chip">{a}
                    <button className="chip-remove" onClick={() => set("attendees", form.attendees.filter(x => x !== a))}>×</button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={save}>{entry ? "Save Changes" : "Add to the Club"}</button>
        </div>
      </div>
    </div>
  );
}

function MapView({ entries }) {
  const leafletReady = useLeaflet();
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const [coords, setCoords] = useState({});
  const [geocoding, setGeocoding] = useState(false);
  const [failed, setFailed] = useState([]);

  useEffect(() => {
    const todo = entries.filter(e => e.restaurant && !coords[e.id] && !e.coords);
    if (!todo.length) return;
    let cancelled = false;
    setGeocoding(true);
    (async () => {
      const updates = {};
      const misses = [];
      for (const e of todo) {
        if (cancelled) break;
        const c = await nominatim(e.restaurant, e.location);
        if (c) updates[e.id] = c;
        else misses.push(e.restaurant);
        await new Promise(r => setTimeout(r, 350));
      }
      if (!cancelled) { setCoords(p => ({ ...p, ...updates })); setFailed(misses); setGeocoding(false); }
    })();
    return () => { cancelled = true; };
  }, [entries]);

  useEffect(() => {
    if (!leafletReady || !mapElRef.current) return;
    const L = window.L;
    if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; }
    const map = L.map(mapElRef.current).setView([50.879, 4.703], 13);
    mapRef.current = map;
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(map);

    const pinIcon = (rating) => L.divIcon({
      html: `<div style="position:relative;width:36px;height:36px">
        <div style="background:#1a1008;width:36px;height:36px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid #b8860b;box-shadow:0 2px 10px rgba(0,0,0,0.35)"></div>
        <div style="position:absolute;top:50%;left:50%;transform:translate(-58%,-58%);font-size:13px;color:#d4a843;font-weight:700">${rating > 0 ? rating : "🍽"}</div>
      </div>`,
      iconSize: [36, 36], iconAnchor: [18, 36], popupAnchor: [0, -38], className: ""
    });

    const pinned = entries.filter(e => coords[e.id] || e.coords);
    pinned.forEach(e => {
      const { lat, lng } = coords[e.id] || e.coords;
      const stars = e.rating > 0 ? ("★".repeat(e.rating) + "☆".repeat(5 - e.rating)) : "";
      const dateStr = e.date ? new Date(e.date + "T12:00").toLocaleDateString("en-BE", { year: "numeric", month: "long", day: "numeric" }) : "";
      L.marker([lat, lng], { icon: pinIcon(e.rating) })
        .addTo(map)
        .bindPopup(`
          <div style="font-family:'DM Sans',sans-serif;min-width:190px;max-width:240px">
            <div style="font-family:'Playfair Display',serif;font-size:1.05rem;font-weight:700;color:#1a1008;margin-bottom:3px">${e.restaurant}</div>
            <div style="font-size:0.73rem;color:#b8860b;margin-bottom:3px">${[e.location, e.cuisine].filter(Boolean).join(" · ")}</div>
            ${stars ? `<div style="color:#b8860b;font-size:0.95rem;margin-bottom:3px">${stars}</div>` : ""}
            ${dateStr ? `<div style="font-size:0.72rem;color:#888;margin-bottom:4px">${dateStr}</div>` : ""}
            ${e.notes ? `<div style="font-size:0.78rem;color:#555;font-style:italic;border-left:2px solid #e8dcc8;padding-left:6px;margin-top:5px">${e.notes.slice(0,110)}${e.notes.length>110?"…":""}</div>` : ""}
            ${e.attendees?.length ? `<div style="margin-top:5px;font-size:0.72rem;color:#777">👥 ${e.attendees.join(", ")}</div>` : ""}
          </div>
        `, { maxWidth: 260 });
    });

    if (pinned.length > 1) {
      map.fitBounds(L.latLngBounds(pinned.map(e => { const c = coords[e.id] || e.coords; return [c.lat, c.lng]; })), { padding: [50, 50] });
    } else if (pinned.length === 1) {
      const c = coords[pinned[0].id] || pinned[0].coords;
      map.setView([c.lat, c.lng], 16);
    }

    return () => { if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; } };
  }, [leafletReady, coords, entries]);

  const pinnedCount = entries.filter(e => coords[e.id] || e.coords).length;

  return (
    <div>
      {geocoding && <div className="map-notice info">🔍 Finding restaurants on the map… ({pinnedCount}/{entries.length} located)</div>}
      {!geocoding && failed.length > 0 && (
        <div className="map-notice warn">⚠️ Couldn't locate: <strong>{failed.join(", ")}</strong> — try a more specific city name.</div>
      )}
      <div className="map-wrapper">
        <div className="map-header">
          <div>
            <h3>📍 Dinner Club Map</h3>
            <p>{pinnedCount} restaurant{pinnedCount !== 1 ? "s" : ""} on the map · Click a pin for details</p>
          </div>
        </div>
        {!leafletReady && (
          <div style={{ height: 520, display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f0e8", color: "#999", fontStyle: "italic" }}>
            Loading map…
          </div>
        )}
        <div id="dinner-map" ref={mapElRef} style={{ display: leafletReady ? "block" : "none" }} />
      </div>
    </div>
  );
}

function fmt(d) {
  if (!d) return "";
  return new Date(d + "T12:00:00").toLocaleDateString("en-BE", { year: "numeric", month: "long", day: "numeric" });
}

export default function DinnerClub() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [tab, setTab] = useState("list");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setEntries(JSON.parse(saved));
    } catch {}
    setLoading(false);
  }, []);

  function save(updated) {
    setEntries(updated);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)); } catch {}
  }

  function handleSave(entry) {
    const exists = entries.find(e => e.id === entry.id);
    save(exists ? entries.map(e => e.id === entry.id ? entry : e) : [entry, ...entries]);
    setModal(null);
  }

  function del(id) { if (window.confirm("Remove this edition?")) save(entries.filter(e => e.id !== id)); }

  const filtered = entries.filter(e => {
    const q = search.toLowerCase();
    return !q || [e.restaurant, e.location, e.cuisine, ...(e.attendees||[])].some(s => s?.toLowerCase().includes(q));
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "newest") return (b.date||"") > (a.date||"") ? 1 : -1;
    if (sort === "oldest") return (a.date||"") > (b.date||"") ? 1 : -1;
    if (sort === "rating ↓") return (b.rating||0) - (a.rating||0);
    if (sort === "rating ↑") return (a.rating||0) - (b.rating||0);
    if (sort === "name A–Z") return a.restaurant.localeCompare(b.restaurant);
    return 0;
  });

  const ratedEntries = entries.filter(e => e.rating > 0);
  const avgRating = ratedEntries.length ? (ratedEntries.reduce((s, e) => s + e.rating, 0) / ratedEntries.length).toFixed(1) : "—";
  const members = [...new Set(entries.flatMap(e => e.attendees||[]))];

  if (loading) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f0e8" }}>
      <p style={{ fontFamily: "Playfair Display,serif", color: "#888", fontSize: "1.2rem", fontStyle: "italic" }}>Setting the table…</p>
    </div>
  );

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <header className="header">
          <div className="header-left">
            <h1>🍷 The Dinner Club</h1>
            <p>Leuven &amp; surroundings</p>
          </div>
          <div className="stat-pills">
            <div className="stat-pill"><span className="num">{entries.length}</span><span className="lbl">Editions</span></div>
            <div className="stat-pill"><span className="num">{members.length}</span><span className="lbl">Members</span></div>
            <div className="stat-pill"><span className="num">{avgRating}</span><span className="lbl">Avg ★</span></div>
          </div>
        </header>

        <nav className="tab-nav">
          <button className={`tab-btn ${tab === "list" ? "active" : ""}`} onClick={() => setTab("list")}>📋 All Editions</button>
          <button className={`tab-btn ${tab === "map" ? "active" : ""}`} onClick={() => setTab("map")}>🗺️ Map View</button>
        </nav>

        <main className="main">
          <div className="top-bar">
            <input className="search-input" placeholder="Search restaurant, location, cuisine, person…" value={search} onChange={e => setSearch(e.target.value)} />
            <button className="btn btn-primary" onClick={() => setModal("new")}>+ Add Edition</button>
          </div>

          {tab === "list" && (
            <>
              <div className="filter-row">
                <span className="sort-label">Sort:</span>
                {SORT_OPTIONS.map(o => (
                  <button key={o} className={`filter-chip ${sort === o ? "active" : ""}`} onClick={() => setSort(o)}>{o}</button>
                ))}
              </div>
              {sorted.length === 0 ? (
                <div className="empty-state">
                  <div className="big">🍽️</div>
                  <h3>{search ? "No matches found" : "No editions yet"}</h3>
                  <p style={{ marginBottom: 20 }}>{search ? "Try a different search." : "Add your first dinner club edition to get started!"}</p>
                  {!search && <button className="btn btn-primary" onClick={() => setModal("new")}>Add your first edition</button>}
                </div>
              ) : (
                <div className="grid">
                  {sorted.map(e => (
                    <div key={e.id} className="card" onClick={() => setModal(e)}>
                      <div className="card-accent" />
                      <div className="card-body">
                        <div className="card-meta">{e.date ? fmt(e.date) : "Date unknown"}{e.cuisine ? ` · ${e.cuisine}` : ""}</div>
                        <div className="card-name">{e.restaurant}</div>
                        {e.location && <div className="card-location">📍 {e.location}</div>}
                        {e.rating > 0 && <RatingDisplay value={e.rating} />}
                        {e.notes && <div className="card-note">{e.notes}</div>}
                        {e.attendees?.length > 0 && (
                          <div className="attendee-tags">{e.attendees.map(a => <span key={a} className="tag">👤 {a}</span>)}</div>
                        )}
                      </div>
                      <div className="card-footer" onClick={ev => ev.stopPropagation()}>
                        <button className="btn btn-ghost" onClick={() => setModal(e)}>Edit</button>
                        <button className="btn btn-danger" onClick={() => del(e.id)}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {tab === "map" && (
            entries.length === 0 ? (
              <div className="empty-state">
                <div className="big">🗺️</div>
                <h3>No editions to map yet</h3>
                <p style={{ marginBottom: 20 }}>Add some dinner editions and they'll appear on the map automatically.</p>
                <button className="btn btn-primary" onClick={() => { setTab("list"); setModal("new"); }}>Add your first edition</button>
              </div>
            ) : <MapView entries={entries} />
          )}
        </main>
      </div>

      {modal && (
        <EntryModal
          entry={modal === "new" ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </>
  );
}
