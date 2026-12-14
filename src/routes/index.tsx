import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Search,
  ArrowUpRight,
  ShieldCheck,
  CalendarCheck,
  LockKeyhole,
  Star,
  Scissors,
  X,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { filterBarbers, services, pageMeta, type barbers } from "@/lib/barberly";
import man from "@/assets/hero-man.asset.json";
import woman from "@/assets/hero-woman.asset.json";
import { useSession } from "@/hooks/useSession";

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { q?: string; service?: string } => ({
    ...(typeof s["q"] === "string" ? { q: s["q"] } : {}),
    ...(typeof s["service"] === "string" ? { service: s["service"] } : {}),
  }),
  head: () => ({
    meta: [
      ...pageMeta(
        "Barberly — Your hair. Your style. Your stylist.",
        "Discover your next favorite barber. A fresh approach to finding great hair and the people behind it.",
      ),
      { property: "og:image", content: man.url },
      { name: "twitter:image", content: man.url },
    ],
  }),
  component: Index,
});
function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const service = services.find((s) => s === search.service) ?? "All";
  const [query, setQuery] = useState(search.q ?? "");
  const [selected, setSelected] = useState<(typeof barbers)[number] | null>(null);
  const session = useSession();
  const results = filterBarbers(search.q ?? "", service);
  function submit(event: React.FormEvent) {
    event.preventDefault();
    void navigate({
      search: {
        ...(search.service ? { service: search.service } : {}),
        ...(query ? { q: query } : {}),
      },
    });
    document.getElementById("popular")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  return (
    <div className="landing">
      <header className="site-header page-width">
        <Link to="/" className="wordmark">
          Barberly<span>.</span>
        </Link>
        <form className="nav-search" onSubmit={submit}>
          <Search size={17} />
          <input
            aria-label="Search barbers"
            placeholder="Find your next great hair day"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <span>⌘ K</span>
        </form>
        <Link to={session ? "/barbers" : "/login"} className="button-dark nav-login">
          {session ? "My account" : "Login"}
          <ArrowUpRight size={16} />
        </Link>
      </header>
      <main>
        <section className="hero page-width">
          <div className="hero-photo photo-left">
            <img
              src={man.url}
              alt="A fresh textured haircut"
              width={1152}
              height={1440}
              fetchPriority="high"
            />
            <div className="photo-caption">
              <span>A cut above the ordinary</span>
              <ArrowUpRight size={20} />
            </div>
            <span className="floating-note">
              <Scissors size={15} /> A little change. A whole new you.
            </span>
          </div>
          <div className="hero-copy">
            <span className="eyebrow">
              <span /> NEW LOOK
            </span>
            <h1>
              Style with
              <br />
              Confident <em>Hair</em>
            </h1>
            <p>
              Good hair starts with the right hands.
              <br />
              Find a stylist who gets you.
            </p>
            <div className="hero-flourish">✳</div>
          </div>
          <div className="hero-photo photo-right">
            <img
              src={woman.url}
              alt="Glossy waves styled with confidence"
              width={1152}
              height={1440}
              fetchPriority="high"
            />
            <div className="photo-caption">
              <span>Your style, beautifully you</span>
              <ArrowUpRight size={20} />
            </div>
          </div>
          <div className="hero-search-area">
            <form onSubmit={submit} className="hero-search">
              <Search size={22} />
              <input
                aria-label="Find your stylist or search a style"
                placeholder="Find your stylist or search a style"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button className="button-dark" type="submit">
                Search
                <ArrowRight size={17} />
              </button>
            </form>
            <div className="filter-chips" aria-label="Filter by service">
              {services.map((s) => (
                <Link
                  key={s}
                  to="/"
                  search={{
                    ...(search.q ? { q: search.q } : {}),
                    ...(s === "All" ? {} : { service: s }),
                  }}
                  className={`filter-chip ${s === service ? "active" : ""}`}
                  aria-current={s === service ? "true" : undefined}
                >
                  {s === "All" && <Scissors size={13} />} {s}
                </Link>
              ))}
            </div>
            <p className="search-note">Your next great hair day is just a search away.</p>
          </div>
        </section>
        <section className="trust-strip page-width" aria-label="Salon inspiration">
          <span className="trust-label">IN GOOD COMPANY</span>
          <div className="trust-logos">
            <span className="logo-a">
              L’ORÉAL <small>PROFESSIONNEL PARIS</small>
            </span>
            <span className="logo-b">
              WELLA <small>PROFESSIONALS</small>
            </span>
            <span className="logo-c">
              Schwarzkopf <small>PROFESSIONAL</small>
            </span>
            <span className="logo-d">
              KÉRASTASE <small>PARIS</small>
            </span>
            <span className="logo-e">
              REDKEN <small>5TH AVENUE NYC</small>
            </span>
          </div>
        </section>
        <section className="experience page-width">
          <div className="section-kicker">LESS FUSS. MORE GOOD HAIR.</div>
          <h2>Best booking experience</h2>
          <div className="feature-row">
            {[
              {
                icon: ShieldCheck,
                title: "Verified Barbers",
                description: "Real talent. Trusted hands.",
              },
              {
                icon: CalendarCheck,
                title: "Instant Booking",
                description: "Your time, on your terms.",
              },
              {
                icon: LockKeyhole,
                title: "Secure Payment",
                description: "One less thing to think about.",
              },
              { icon: Star, title: "Top-Rated Styles", description: "Loved looks, happy people." },
            ].map(({ icon: Icon, title, description }) => (
              <div className="feature" key={title}>
                <span className="feature-icon">
                  <Icon size={25} strokeWidth={1.4} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="popular-section page-width" id="popular">
          <div className="popular-heading">
            <div>
              <span className="section-kicker">GOOD HAIR. GREAT PEOPLE.</span>
              <h2>
                Popular<span className="heading-dot">.</span>
              </h2>
            </div>
            <p>The hands behind your next favorite look.</p>
          </div>
          <div className="barber-grid">
            {results.map((b) => (
              <button
                type="button"
                className="barber-card"
                key={b.name}
                onClick={() => setSelected(b)}
                aria-label={`Meet ${b.name}`}
              >
                <div className="card-photo">
                  <img
                    src={b.photo}
                    alt={`${b.name}, featured stylist`}
                    width={540}
                    height={720}
                    loading="lazy"
                  />
                  <span className="popular-badge">
                    <span />
                    Popular
                  </span>
                  <span className="card-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <div className="card-content">
                  <h3>{b.name}</h3>
                  <p className="shop-name">{b.shop}</p>
                  <p className="location">
                    <MapPin size={12} />
                    {b.location}
                  </p>
                  <div className="service-tags">
                    {b.services.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <div className="card-bottom">
                    <span className="rating">
                      <Star size={13} fill="currentColor" />
                      {b.rating}
                      <span>({b.reviews})</span>
                    </span>
                    <span className="price">
                      from <strong>${b.price}</strong>
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
          {results.length === 0 && (
            <div className="empty-results">
              <Scissors />
              <h3>No matches just yet</h3>
              <p>Try another name or choose a different service.</p>
              <Link to="/" search={{}} className="text-link" onClick={() => setQuery("")}>
                Clear filters <ArrowRight size={15} />
              </Link>
            </div>
          )}
          <p className="demo-note">
            A preview of what’s coming. Featured stylists and salon details are illustrative.
          </p>
        </section>
      </main>
      <footer className="page-width footer">
        <Link to="/" className="wordmark">
          Barberly<span>.</span>
        </Link>
        <p>Good hair. A little more confidence.</p>
        <span>© 2026 Barberly</span>
      </footer>
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="barber-dialog-title"
            className="preview-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="dialog-close"
              aria-label="Close preview"
              onClick={() => setSelected(null)}
              autoFocus
            >
              <X size={20} />
            </button>
            <span className="eyebrow">A LITTLE PREVIEW</span>
            <h2 id="barber-dialog-title">Meet {selected.name}</h2>
            <p>
              Full barber profiles and appointment booking are coming in the next milestone. This is
              a sample listing.
            </p>
            <Link to="/login" className="button-dark">
              Join Barberly <ArrowUpRight size={16} />
            </Link>
          </section>
        </div>
      )}
    </div>
  );
}
