import React, { useState } from "react";
import {
  Activity,
  Atom,
  Award,
  Bell,
  BookOpen,
  Brain,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  Dna,
  FlaskConical,
  GraduationCap,
  Home,
  Library,
  Menu,
  Microscope,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  X,
  Compass,
  BookMarked,
  Beaker,
  ChartNoAxesCombined,
  UserRound,
  ArrowRight,
  Clock,
  Layers,
} from "lucide-react";

const navigation = [
  {
    heading: "OVERVIEW",
    items: [
      { name: "Dashboard", icon: Home },
      { name: "Courses", icon: BookOpen },
      { name: "Disciplines", icon: Microscope },
      { name: "Learning Pathways", icon: Compass },
    ],
  },
  {
    heading: "SCIENCE TOOLS",
    items: [
      { name: "Virtual Laboratory", icon: FlaskConical },
      { name: "Sample Identification", icon: Search },
      { name: "Science Calculators", icon: Atom },
      { name: "Assessments", icon: ClipboardCheck },
    ],
  },
  {
    heading: "RESEARCH & DISCOVERY",
    items: [
      { name: "Research Centre", icon: ChartNoAxesCombined },
      { name: "Science Library", icon: Library },
      { name: "AI Science Tutor", icon: Brain },
    ],
  },
  {
    heading: "MY LEARNING",
    items: [
      { name: "Achievements", icon: Award },
      { name: "Notifications", icon: Bell },
      { name: "My Profile", icon: UserRound },
      { name: "Settings", icon: Settings },
    ],
  },
];

const disciplines = [
  "Microbiology",
  "Biochemistry",
  "Botany",
  "Zoology",
  "Biotechnology",
  "Genetics",
  "Cell Biology",
  "Molecular Biology",
  "Ecology",
  "Parasitology",
  "Immunology",
  "Physiology",
];

const quickActions = [
  {
    name: "Explore Disciplines",
    description: "Discover the branches of Life Sciences.",
    icon: Microscope,
    target: "Disciplines",
  },
  {
    name: "Browse Courses",
    description: "Build your scientific knowledge.",
    icon: BookOpen,
    target: "Courses",
  },
  {
    name: "Virtual Laboratory",
    description: "Explore practical science activities.",
    icon: FlaskConical,
    target: "Virtual Laboratory",
  },
  {
    name: "Research Centre",
    description: "Develop your research skills.",
    icon: ChartNoAxesCombined,
    target: "Research Centre",
  },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const changePage = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const allItems = navigation.flatMap((group) => group.items);

  const searchResults = allItems.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const ActiveIcon =
    allItems.find((item) => item.name === activePage)?.icon || Home;

  return (
    <div className="app-shell">
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #f6f9f7;
          font-family: "DM Sans", sans-serif;
          color: #26372f;
        }

        button, input {
          font: inherit;
        }

        button {
          cursor: pointer;
        }

        .app-shell {
          min-height: 100vh;
          display: flex;
        }

        .sidebar {
          width: 255px;
          position: fixed;
          top: 0;
          bottom: 0;
          left: 0;
          z-index: 20;
          background: white;
          border-right: 1px solid #e7eeea;
          padding: 24px 16px;
          overflow-y: auto;
          transition: transform .25s ease;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 4px 8px 27px;
          color: #106b49;
          font-family: Outfit, sans-serif;
          font-size: 21px;
          font-weight: 800;
          letter-spacing: .7px;
        }

        .brand-symbol {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: #16845b;
          color: white;
          font-size: 23px;
        }

        .sidebar-label {
          font-size: 10px;
          font-weight: 800;
          color: #9aa79f;
          letter-spacing: 1.2px;
          padding: 17px 10px 9px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 11px 12px;
          margin: 2px 0;
          border: 0;
          border-radius: 9px;
          background: transparent;
          color: #718078;
          font-size: 13px;
          text-align: left;
          transition: .2s;
        }

        .nav-item:hover {
          background: #f0f7f3;
          color: #16845b;
        }

        .nav-item.active {
          background: #e8f5ee;
          color: #106b49;
          font-weight: 700;
        }

        .sidebar-bottom {
          margin-top: 25px;
          padding: 15px 12px;
          border-radius: 12px;
          background: #f1f8f4;
          color: #557064;
          font-size: 11px;
          line-height: 1.7;
        }

        .sidebar-bottom strong {
          display: block;
          color: #16845b;
          font-size: 12px;
        }

        .main-area {
          width: calc(100% - 255px);
          margin-left: 255px;
          min-height: 100vh;
        }

        .topbar {
          height: 76px;
          padding: 0 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          background: white;
          border-bottom: 1px solid #e7eeea;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .topbar-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .topbar-title {
          font-family: Outfit, sans-serif;
          font-size: 19px;
          font-weight: 700;
        }

        .search-box {
          width: 260px;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 13px;
          background: #f6f9f7;
          border: 1px solid #e8efeb;
          border-radius: 9px;
          color: #87958d;
        }

        .search-box input {
          width: 100%;
          border: 0;
          outline: none;
          background: transparent;
          color: #26372f;
          font-size: 12px;
        }

        .topbar-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .icon-button {
          border: 0;
          background: transparent;
          color: #68786f;
          display: grid;
          place-items: center;
          padding: 7px;
        }

        .profile-circle {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #e8f5ee;
          color: #16845b;
          font-weight: 800;
        }

        .mobile-menu {
          display: none;
        }

        .page-content {
          max-width: 1500px;
          margin: auto;
          padding: 30px;
        }

        .welcome-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 38px;
          border: 1px solid #dceee4;
          border-radius: 20px;
          background: linear-gradient(115deg, #edf8f1, #eaf8f6);
          overflow: hidden;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #16845b;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.3px;
        }

        .welcome-card h1 {
          margin: 16px 0 10px;
          font-family: Outfit, sans-serif;
          font-size: clamp(27px, 4vw, 38px);
          line-height: 1.2;
        }

        .welcome-card p {
          max-width: 550px;
          color: #718078;
          font-size: 13px;
          line-height: 1.8;
        }

        .primary-button {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: 15px;
          padding: 12px 18px;
          border: 0;
          border-radius: 9px;
          background: #16845b;
          color: white;
          font-size: 12px;
          font-weight: 700;
        }

        .welcome-art {
          color: #16845b;
          opacity: .22;
          flex-shrink: 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
          margin-top: 22px;
        }

        .stat-card {
          padding: 19px;
          border: 1px solid #e7eeea;
          border-radius: 13px;
          background: white;
        }

        .stat-icon {
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: #e8f5ee;
          color: #16845b;
        }

        .stat-value {
          margin-top: 15px;
          font-family: Outfit, sans-serif;
          font-size: 25px;
          font-weight: 700;
        }

        .stat-label {
          margin-top: 4px;
          color: #87958d;
          font-size: 11px;
        }        .section {
          margin-top: 35px;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 17px;
        }

        .section-heading h2 {
          margin: 6px 0 0;
          font-family: Outfit, sans-serif;
          font-size: 20px;
        }

        .section-heading p {
          margin-top: 6px;
          color: #87958d;
          font-size: 12px;
        }

        .action-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }

        .action-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 15px;
          padding: 19px;
          border: 1px solid #e7eeea;
          border-radius: 13px;
          background: white;
          text-align: left;
          transition: .2s;
        }

        .action-card:hover {
          transform: translateY(-3px);
          border-color: #b7ddc8;
          box-shadow: 0 8px 25px rgba(25,70,50,.06);
        }

        .action-icon {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: #e8f5ee;
          color: #16845b;
        }

        .action-card strong {
          display: block;
          font-size: 13px;
        }

        .action-card small {
          display: block;
          margin-top: 7px;
          color: #87958d;
          font-size: 11px;
          line-height: 1.6;
        }

        .discipline-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .discipline-card {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 16px;
          border: 1px solid #e7eeea;
          border-radius: 11px;
          background: white;
          font-size: 12px;
          font-weight: 700;
        }

        .discipline-card svg {
          color: #16845b;
        }

        .content-panel {
          padding: 28px;
          border: 1px solid #e7eeea;
          border-radius: 15px;
          background: white;
        }

        .content-panel h2 {
          font-family: Outfit, sans-serif;
          margin-bottom: 10px;
        }

        .content-panel p {
          color: #87958d;
          font-size: 13px;
          line-height: 1.8;
        }

        .coming-soon {
          display: inline-block;
          margin-top: 18px;
          padding: 8px 12px;
          border-radius: 20px;
          background: #e8f5ee;
          color: #16845b;
          font-size: 11px;
          font-weight: 700;
        }

        .page-footer {
          margin-top: 45px;
          padding: 20px 0;
          border-top: 1px solid #e7eeea;
          color: #9aa79f;
          font-size: 11px;
          text-align: center;
        }

        .search-results {
          position: absolute;
          top: 62px;
          right: 30px;
          width: 260px;
          padding: 10px;
          border: 1px solid #e7eeea;
          border-radius: 10px;
          background: white;
          box-shadow: 0 10px 30px rgba(0,0,0,.08);
          z-index: 30;
        }

        .search-result {
          display: block;
          width: 100%;
          padding: 10px;
          border: 0;
          border-radius: 7px;
          background: white;
          color: #52645a;
          text-align: left;
          font-size: 12px;
        }

        .search-result:hover {
          background: #e8f5ee;
          color: #16845b;
        }

        @media (max-width: 1050px) {
          .stats-grid, .action-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .discipline-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .sidebar {
            transform: translateX(-100%);
            box-shadow: none;
          }

          .sidebar.open {
            transform: translateX(0);
            box-shadow: 10px 0 35px rgba(0,0,0,.08);
          }

          .main-area {
            width: 100%;
            margin-left: 0;
          }

          .topbar {
            height: 66px;
            padding: 0 15px;
          }

          .mobile-menu {
            display: grid;
          }

          .topbar-title {
            font-size: 16px;
          }

          .search-box {
            width: 38px;
            padding: 10px;
          }

          .search-box input {
            display: none;
          }

          .topbar-actions {
            gap: 8px;
          }

          .page-content {
            padding: 18px 14px;
          }

          .welcome-card {
            padding: 25px 20px;
          }

          .welcome-art {
            display: none;
          }

          .stats-grid {
            gap: 10px;
          }

          .stat-card {
            padding: 14px;
          }

          .action-grid {
            gap: 10px;
          }

          .action-card {
            padding: 14px;
          }

          .discipline-grid {
            grid-template-columns: 1fr;
          }

          .search-results {
            right: 10px;
            top: 57px;
            width: 240px;
          }
        }
      `}</style>

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="brand">
          <span className="brand-symbol">B</span>
          BIOVERSE
        </div>

        {navigation.map((group) => (
          <div key={group.heading}>
            <div className="sidebar-label">{group.heading}</div>

            {group.items.map(({ name, icon: Icon }) => (
              <button
                key={name}
                className={`nav-item ${
                  activePage === name ? "active" : ""
                }`}
                onClick={() => changePage(name)}
              >
                <Icon size={17} />
                <span>{name}</span>
              </button>
            ))}
          </div>
        ))}

        <div className="sidebar-bottom">
          <strong>BIOVERSE V2</strong>
          Explore Life. Understand Science.
          <br />
          Discover Possibilities.
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button mobile-menu"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle navigation"
            >
              {sidebarOpen ? <X size={21} /> : <Menu size={21} />}
            </button>

            <span className="topbar-title">{activePage}</span>
          </div>

          <div className="search-box">
            <Search size={16} />
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search BIOVERSE..."
            />
          </div>

          <div className="topbar-actions">
            <button
              className="icon-button"
              onClick={() => changePage("Notifications")}
              aria-label="Notifications"
            >
              <Bell size={19} />
            </button>

            <button
              className="icon-button"
              onClick={() => changePage("My Profile")}
              aria-label="My profile"
            >
              <span className="profile-circle">S</span>
            </button>
          </div>

          {searchQuery && (
            <div className="search-results">
              {searchResults.length ? (
                searchResults.map((item) => (
                  <button
                    key={item.name}
                    className="search-result"
                    onClick={() => {
                      changePage(item.name);
                      setSearchQuery("");
                    }}
                  >
                    {item.name}
                  </button>
                ))
              ) : (
                <p className="search-result">No matching pages found.</p>
              )}
            </div>
          )}
        </header>

        <div className="page-content">
          {activePage === "Dashboard" ? (
            <Dashboard changePage={changePage} />
          ) : activePage === "Disciplines" ? (
            <section className="section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">EXPLORE SCIENCE</span>
                  <h2>Life Sciences Disciplines</h2>
                  <p>Discover the different fields of scientific study.</p>
                </div>
              </div>

              <div className="discipline-grid">
                {disciplines.map((discipline) => (
                  <article className="discipline-card" key={discipline}>
                    <Dna size={21} />
                    {discipline}
                  </article>
                ))}
              </div>
            </section>
          ) : (
            <section className="content-panel">
              <span className="eyebrow">
                <ActiveIcon size={14} /> BIOVERSE LEARNING ECOSYSTEM
              </span>

              <h2>{activePage}</h2>

              <p>
                Welcome to the {activePage} section of BIOVERSE.
                This section will provide tools and resources to support
                your scientific learning, discovery and development.
              </p>

              <span className="coming-soon">
                Section under development
              </span>
            </section>
          )}

          <footer className="page-footer">
            BIOVERSE © {new Date().getFullYear()} · Explore Life.
            Understand Science. Discover Possibilities.
          </footer>
        </div>
      </main>
    </div>
  );
}function Dashboard({ changePage }) {
  return (
    <>
      <section className="welcome-card">
        <div>
          <span className="eyebrow">
            <Sparkles size={14} /> THE LIFE SCIENCES ECOSYSTEM
          </span>

          <h1>Welcome to BIOVERSE.</h1>

          <p>
            Your universe of scientific learning, discovery and
            innovation starts here. Explore disciplines, develop
            new skills and deepen your understanding of life.
          </p>

          <button
            className="primary-button"
            onClick={() => changePage("Courses")}
          >
            Explore courses <ArrowRight size={16} />
          </button>
        </div>

        <div className="welcome-art">
          <Dna size={125} strokeWidth={1.1} />
        </div>
      </section>

      <section className="stats-grid">
        {[
          {
            label: "Disciplines",
            value: "23",
            icon: Microscope,
          },
          {
            label: "Learning levels",
            value: "100L–PhD",
            icon: GraduationCap,
          },
          {
            label: "Science resources",
            value: "Growing",
            icon: Library,
          },
          {
            label: "Learning progress",
            value: "Ready",
            icon: Activity,
          },
        ].map(({ label, value, icon: Icon }) => (
          <article className="stat-card" key={label}>
            <div className="stat-icon">
              <Icon size={19} />
            </div>

            <div className="stat-value">{value}</div>
            <div className="stat-label">{label}</div>
          </article>
        ))}
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">GET STARTED</span>
            <h2>Where would you like to go?</h2>
          </div>
        </div>

        <div className="action-grid">
          {quickActions.map(({ name, description, icon: Icon, target }) => (
            <button
              className="action-card"
              key={name}
              onClick={() => changePage(target)}
            >
              <span className="action-icon">
                <Icon size={21} />
              </span>

              <span>
                <strong>{name}</strong>
                <small>{description}</small>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE WORLD OF LIFE SCIENCES</span>
            <h2>Explore scientific disciplines</h2>
            <p>Discover the many fields that make up Life Sciences.</p>
          </div>

          <button
            className="primary-button"
            onClick={() => changePage("Disciplines")}
          >
            View all <ArrowRight size={15} />
          </button>
        </div>

        <div className="discipline-grid">
          {disciplines.slice(0, 6).map((discipline) => (
            <article className="discipline-card" key={discipline}>
              <Dna size={20} />
              {discipline}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default App;