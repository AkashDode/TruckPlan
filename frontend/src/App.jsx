
import React, { useEffect, useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';

/* =========================
   SHARED TENDER FILE HELPERS
========================= */

const MAX_TENDER_SIZE = 10 * 1024 * 1024;
const ALLOWED_TENDER_EXTENSIONS = /\.(pdf|doc|docx|jpg|jpeg|png)$/i;

function viewTenderFile(file) {
  if (!(file instanceof File)) {
    alert('This tender file is not available in the current browser session.');
    return;
  }

  const fileUrl = URL.createObjectURL(file);
  const newWindow = window.open(fileUrl, '_blank');

  if (!newWindow) {
    URL.revokeObjectURL(fileUrl);
    alert('Please allow pop-ups to view the tender document.');
    return;
  }

  window.setTimeout(() => URL.revokeObjectURL(fileUrl), 60000);
}

function formatFileSize(size = 0) {
  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`;
  }

  return `${(size / 1024 / 1024).toFixed(2)} MB`;
}

/* =========================
   LANDING PAGE
========================= */

const features = [
  {
    icon: '↗',
    title: 'Smart Dispatching',
    description: 'Plan loads, assign drivers, and manage dispatch operations from one centralized workspace.',
  },
  {
    icon: '◎',
    title: 'Real-Time Tracking',
    description: 'Monitor vehicle movement and shipment progress with up-to-date visibility.',
  },
  {
    icon: '▤',
    title: 'Fleet Management',
    description: 'Manage vehicles, drivers, availability, and fleet readiness in one place.',
  },
  {
    icon: '◷',
    title: 'Operational Insights',
    description: 'Understand operations with reports, performance indicators, and activity history.',
  },
];

function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>
        <span className="brand-mark">T</span>
        <span>Truck<span>Plan</span></span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        ☰
      </button>

      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#platform" onClick={() => setMenuOpen(false)}>Platform</a>
        <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
        <a href="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </nav>

      <div className="nav-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
         title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
        <Link to="/login" className="login-link">
          Log in
        </Link>
        <Link to="/register" className="button button-small">
          Register
        </Link>
        <a href="#contact" className="button button-small">Book a Demo ↗</a>
      </div>
    </header>
  );
}

function DashboardPreview() {
  return (
    <div className="dashboard-window">
      <div className="dashboard-topbar">
        <strong>TruckPlan</strong>
        <span className="live-indicator">● System operational</span>
      </div>

      <div className="dashboard-body">
        <aside className="dashboard-sidebar">
          <div className="sidebar-label">WORKSPACE</div>
          <div className="side-item active">▦ <span>Overview</span></div>
          <div className="side-item">⇄ <span>Dispatch</span></div>
          <div className="side-item">⌖ <span>Live Tracking</span></div>
          <div className="side-item">▤ <span>Fleet</span></div>
          <div className="side-item">▧ <span>Reports</span></div>
        </aside>

        <main className="dashboard-content">
          <div className="dash-heading">
            <div>
              <div className="dash-eyebrow">OPERATIONS</div>
              <h3>Operations overview</h3>
              <p>Here's what's happening across your fleet.</p>
            </div>
          </div>

          <div className="stat-grid">
            <div className="stat-card">
              <span>Active Loads</span>
              <strong>128</strong>
              <small>↑ 12% this week</small>
            </div>
            <div className="stat-card">
              <span>Available Trucks</span>
              <strong>42</strong>
              <small>Out of 56 vehicles</small>
            </div>
            <div className="stat-card">
              <span>On-Time Delivery</span>
              <strong>96.8%</strong>
              <small>↑ 2.4% this month</small>
            </div>
          </div>

          <div className="activity-card">
            <div className="card-heading">
              <strong>Recent dispatches</strong>
            </div>
            <div className="dispatch-row">
              <strong>Toronto → Chicago</strong>
              <span className="status-badge in-transit">In transit</span>
            </div>
            <div className="dispatch-row">
              <strong>Montreal → New York</strong>
              <span className="status-badge delivered">Delivered</span>
            </div>
            <div className="dispatch-row">
              <strong>Ottawa → Detroit</strong>
              <span className="status-badge pending">Pending</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />

        <div className="hero-content">
          <div className="hero-tag">
            <span className="tag-dot" />
            THE SMARTER WAY TO MOVE FREIGHT
          </div>

          <h1>
            Every move.<br />
            <span>One command.</span>
          </h1>

          <p className="hero-description">
            Simplify dispatching, connect your fleet, and keep every delivery
            moving forward. One platform for complete transportation visibility.
          </p>

          <div className="hero-buttons">
            <a href="/dashboard" className="button">Get started ↗</a>
            <a href="#platform" className="button button-outline">
              Explore platform →
            </a>
          </div>

          <div className="hero-trust">
            <strong>Built for modern logistics</strong>
            <small>Dispatch. Track. Deliver.</small>
          </div>
        </div>

        <div className="hero-dashboard" id="platform">
          <DashboardPreview />
        </div>

        <div className="hero-bottom">
          <span>DISPATCH MANAGEMENT</span>
          <span>FLEET VISIBILITY</span>
          <span>OPERATIONAL CONTROL</span>
          <span>BUILT TO SCALE</span>
        </div>
      </section>

      <section className="intro-section" id="about">
        <div className="section-label">ONE PLATFORM. MORE CONTROL.</div>
        <div className="intro-grid">
          <h2>
            Logistics moves fast.<br />
            <span>Your operations should too.</span>
          </h2>
          <p>
            TruckPlan brings dispatch operations, fleet information, and
            shipment activity together in one place.
          </p>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-label">THE TRUCKPLAN PLATFORM</div>
        <div className="section-heading">
          <h2>Everything connected.<br /><span>Nothing overlooked.</span></h2>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <a href="#contact">Learn more ↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div>
          <div className="section-label">READY TO MOVE FORWARD?</div>
          <h2>Take control of<br /><span>every mile.</span></h2>
          <p>Let's build a smarter way to manage transportation.</p>
        </div>
        <a href="mailto:hello@truckplan.com" className="button cta-button">
          Talk to our team ↗
        </a>
      </section>

      <footer className="footer">
        <a href="#home" className="brand">
          <span className="brand-mark">T</span>
          <span>Truck<span>Plan</span></span>
        </a>
        <p>Transportation, under control.</p>
        <span>© 2026 TruckPlan. All rights reserved.</span>
      </footer>
    </>
  );
}



/* =========================
   LOGIN AND REGISTER PAGES
========================= */

function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="auth-page">
      <div className="auth-left">
        <Link to="/" className="brand auth-brand">
          <span className="brand-mark">T</span>
          <span>Truck<span>Plan</span></span>
        </Link>

        <div className="auth-message">
          <span className="auth-tag">TRANSPORTATION MANAGEMENT</span>
          <h1>
            Every move.<br />
            <span>One command.</span>
          </h1>
          <p>
            Manage dispatches, connect your fleet, and keep
            every delivery moving forward with TruckPlan.
          </p>
        </div>

        <div className="auth-footer">
          © 2026 TruckPlan. All rights reserved.
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-container">
          <Link to="/" className="auth-back-link">
            ← Back to home
          </Link>

          <div className="auth-heading">
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}

/* =========================
   LOGIN PAGE
========================= */

function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError('Please enter your email and password.');
      return;
    }

    // Frontend demonstration only.
    // Connect this form to your backend authentication API later.
    navigate('/dashboard');
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Enter your details to access your TruckPlan workspace."
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="login-email">Email address</label>

          <input
            id="login-email"
            type="email"
            name="email"
            placeholder="you@company.com"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>

        <div className="auth-field">
          <label htmlFor="login-password">Password</label>

          <div className="password-input-wrap">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        {error && <p className="auth-error">{error}</p>}

        <button type="submit" className="auth-submit">
          Log in to TruckPlan →
        </button>
      </form>

      <div className="auth-switch">
        Don't have an account?{' '}
        <Link to="/register">Create an account</Link>
      </div>
    </AuthLayout>
  );
}

/* =========================
   REGISTER PAGE
========================= */

function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    // Frontend demonstration only.
    // Account creation will be connected to the backend API later.
    alert(
      'Registration form validated. Backend integration is required to create your account.'
    );

    navigate('/login');
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Get started with your TruckPlan workspace."
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="register-name">Full name</label>

          <input
            id="register-name"
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            required
          />
        </div>

        <div className="auth-field">
          <label htmlFor="register-email">Email address</label>

          <input
            id="register-email"
            type="email"
            name="email"
            placeholder="you@company.com"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>

        <div className="auth-field">
          <label htmlFor="register-password">Password</label>

          <div className="password-input-wrap">
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Minimum 8 characters"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
              minLength={8}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        <div className="auth-field">
          <label htmlFor="register-confirm-password">
            Confirm password
          </label>

          <div className="password-input-wrap">
            <input
              id="register-confirm-password"
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              aria-label={
                showConfirmPassword
                  ? 'Hide confirm password'
                  : 'Show confirm password'
              }
            >
              {showConfirmPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        {error && <p className="auth-error">{error}</p>}

        <button type="submit" className="auth-submit">
          Create account →
        </button>
      </form>

      <div className="auth-switch">
        Already have an account?{' '}
        <Link to="/login">Log in</Link>
      </div>
    </AuthLayout>
  );
}

/* =========================
   DASHBOARD
========================= */

function DashboardPage({ theme, toggleTheme }) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [search, setSearch] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingShipment, setEditingShipment] = useState(null);

  // New state for delete confirmation
  const [shipmentToDelete, setShipmentToDelete] = useState(null);

  const [shipments, setShipments] = useState([
    {
      id: 'LD-1001',
      route: 'Toronto → Chicago',
      driver: 'James Wilson',
      truck: 'TRK-204',
      status: 'In Transit',
      date: '2026-12-03',
      tenderFile: null,
      tenderFileObject: null,
    },
    {
      id: 'LD-1002',
      route: 'Montreal → New York',
      driver: 'Michael Brown',
      truck: 'TRK-118',
      status: 'Delivered',
      date: '2026-12-03',
      tenderFile: null,
      tenderFileObject: null,
    },
    {
      id: 'LD-1003',
      route: 'Ottawa → Detroit',
      driver: 'Robert Smith',
      truck: 'TRK-092',
      status: 'Pending',
      date: '2026-12-04',
      tenderFile: null,
      tenderFileObject: null,
    },
    {
      id: 'LD-1004',
      route: 'Vancouver → Calgary',
      driver: 'David Miller',
      truck: 'TRK-301',
      status: 'In Transit',
      date: '2026-12-04',
      tenderFile: null,
      tenderFileObject: null,
    },
  ]);

  const navigation = [
    { name: 'Overview', icon: '▦' },
    { name: 'Dispatches', icon: '⇄' },
    { name: 'Fleet', icon: '▤' },
    { name: 'Drivers', icon: '♙' },
    { name: 'Tracking', icon: '⌖' },
    { name: 'Reports', icon: '▧' },
  ];

  const filteredShipments = shipments.filter((shipment) =>
    `${shipment.id} ${shipment.route} ${shipment.driver} ${shipment.truck} ${shipment.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function openCreateForm() {
    setEditingShipment(null);
    setShowCreateForm(true);
  }

  function openEditForm(shipment) {
    setEditingShipment(shipment);
    setShowCreateForm(true);
  }

  function saveShipment(updatedShipment) {
    setShipments((previous) => {
      const exists = previous.some(
        (shipment) => shipment.id === updatedShipment.id
      );

      if (exists) {
        return previous.map((shipment) =>
          shipment.id === updatedShipment.id ? updatedShipment : shipment
        );
      }

      return [updatedShipment, ...previous];
    });

    setShowCreateForm(false);
    setEditingShipment(null);
    setActiveTab('Dispatches');
    setSearch('');
  }

  // Open delete confirmation
  function openDeleteConfirmation(shipment) {
    setShipmentToDelete(shipment);
  }

  // Cancel delete
  function cancelDelete() {
    setShipmentToDelete(null);
  }

  // Confirm and delete dispatch
  function confirmDeleteShipment() {
    if (!shipmentToDelete) return;

    const deletedId = shipmentToDelete.id;

    setShipments((previous) =>
      previous.filter((shipment) => shipment.id !== deletedId)
    );

    // Close edit modal if the same dispatch is being edited
    if (editingShipment?.id === deletedId) {
      setShowCreateForm(false);
      setEditingShipment(null);
    }

    setShipmentToDelete(null);
    setActiveTab('Dispatches');
    setSearch('');

  }

  function renderContent() {
    if (activeTab === 'Overview') {
      return (
        <>
          <div className="dash-welcome">
            <div>
              <span className="dash-kicker">YOUR OPERATIONS AT A GLANCE</span>
              <h1>Good morning, Admin</h1>
              <p>Here's what's happening across your transportation network.</p>
            </div>

            <button className="primary-action" onClick={openCreateForm}>
              + Create dispatch
            </button>
          </div>

          <div className="overview-stats">
            <div className="overview-stat">
              <span className="overview-stat-icon blue">⇄</span>
              <p>Active Loads</p>
              <strong>
                {shipments.filter(
                  (s) => s.status !== 'Delivered' && s.status !== 'Cancelled'
                ).length}
              </strong>
              <small>Current dispatch records</small>
            </div>

            <div className="overview-stat">
              <span className="overview-stat-icon green">▤</span>
              <p>Available Trucks</p>
              <strong>42 <small>/ 56</small></strong>
              <small>Fleet availability</small>
            </div>

            <div className="overview-stat">
              <span className="overview-stat-icon purple">⌖</span>
              <p>On-Time Delivery</p>
              <strong>96.8%</strong>
              <small>Current performance</small>
            </div>

            <div className="overview-stat">
              <span className="overview-stat-icon orange">♙</span>
              <p>Active Drivers</p>
              <strong>38</strong>
              <small>4 currently unavailable</small>
            </div>
          </div>

          <section className="panel recent-panel">
            <div className="panel-heading">
              <div>
                <h2>Recent dispatches</h2>
                <p>Latest shipment activity</p>
              </div>

              <button
                className="text-action"
                onClick={() => setActiveTab('Dispatches')}
              >
                View all →
              </button>
            </div>

            <ShipmentTable
              rows={shipments.slice(0, 3)}
              onEdit={openEditForm}
              onDelete={openDeleteConfirmation}
            />
          </section>
        </>
      );
    }

    if (activeTab === 'Dispatches') {
      return (
        <>
          <div className="dash-welcome">
            <div>
              <span className="dash-kicker">TRANSPORTATION OPERATIONS</span>
              <h1>Dispatch management</h1>
              <p>Review and manage your shipment assignments and tenders.</p>
            </div>

            <button className="primary-action" onClick={openCreateForm}>
              + New dispatch
            </button>
          </div>

          <section className="panel table-panel">
            <div className="panel-heading">
              <div>
                <h2>All dispatches</h2>
                <p>Manage your current shipment records</p>
              </div>

              <input
                className="table-search"
                placeholder="Search dispatches..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <ShipmentTable
              rows={filteredShipments}
              onEdit={openEditForm}
              onDelete={openDeleteConfirmation}
            />
          </section>
        </>
      );
    }

    const descriptions = {
      Fleet: 'Manage your vehicles, availability, and maintenance information.',
      Drivers: 'View your driver directory and assignment information.',
      Tracking: 'Monitor shipment progress and vehicle movement.',
      Reports: 'Review operational performance and transportation activity.',
    };

    return (
      <div className="dash-welcome">
        <div>
          <span className="dash-kicker">TRUCKPLAN WORKSPACE</span>
          <h1>{activeTab}</h1>
          <p>{descriptions[activeTab]}</p>

          <div className="coming-soon">
            <span>✦</span>
            <h2>{activeTab} workspace</h2>
            <p>This module is planned for the next development stage.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-dashboard">
      <aside className="app-sidebar">
        <a href="/" className="brand dashboard-brand-link">
          <span className="brand-mark">T</span>
          <span>Truck<span>Plan</span></span>
        </a>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="app-side-nav">
          {navigation.map((item) => (
            <button
              key={item.name}
              className={
                activeTab === item.name
                  ? 'app-side-link selected'
                  : 'app-side-link'
              }
              onClick={() => {
                setActiveTab(item.name);
                setSearch('');
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="workspace-label">PREFERENCES</div>

          <button
            className="app-side-link"
            onClick={() => alert('Settings will be added later.')}
          >
            <span>⚙</span> Settings
          </button>

          <div className="profile-card">
            <div className="profile-avatar">AD</div>
            <div>
              <strong>Admin User</strong>
              <small>Administrator</small>
            </div>
            <span className="profile-menu">•••</span>
          </div>
        </div>
      </aside>

      <main className="app-main">
        <header className="app-topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> {activeTab}
          </div>

          <div className="topbar-actions">
            <span className="topbar-status">
              <i /> All systems operational
            </span>
            <button type="button" className="theme-toggle" onClick={toggleTheme}
              aria-label="Toggle color theme" 
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? '☀' : '☾'}
            </button>
            <button className="notification-button" aria-label="Notifications">
              ♧
            </button>
            <div className="topbar-avatar">AD</div>
          </div>
        </header>

        <div className="app-main-content">
          {renderContent()}

          {showCreateForm && (
            <CreateDispatchModal
              key={editingShipment?.id || 'new-dispatch'}
              initialData={editingShipment}
              nextId={1001 + shipments.length}
              onClose={() => {
                setShowCreateForm(false);
                setEditingShipment(null);
              }}
              onSave={saveShipment}
            />
          )}

          {/* DELETE CONFIRMATION POPUP */}
          {shipmentToDelete && (
            <DeleteConfirmationModal
              shipment={shipmentToDelete}
              onCancel={cancelDelete}
              onConfirm={confirmDeleteShipment}
            />
          )}
        </div>
      </main>
    </div>
  );
}

/* =========================
   SHIPMENT TABLE
========================= */

function ShipmentTable({ rows, onEdit, onDelete }) {
  if (!rows.length) {
    return <p className="empty-table">No matching dispatches found.</p>;
  }

  return (
    <div className="shipment-table-wrap">
      <table className="shipment-table">
        <thead>
          <tr>
            <th>LOAD ID</th>
            <th>ROUTE</th>
            <th>DRIVER</th>
            <th>VEHICLE</th>
            <th>STATUS</th>
            <th>DATE</th>
            <th>TENDER</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td className="load-id">{row.id}</td>
              <td>{row.route}</td>
              <td>{row.driver}</td>
              <td>{row.truck}</td>

              <td>
                <span
                  className={`shipment-status ${row.status
                    .toLowerCase()
                    .replace(' ', '-')}`}
                >
                  {row.status}
                </span>
              </td>

              <td>{row.date}</td>

              <td>
                {row.tenderFile ? (
                  <button
                    type="button"
                    className="table-view-tender"
                    onClick={() => {
                      if (!row.tenderFileObject) {
                        alert(
                          'Tender file is not available in this browser session. Please upload it again.'
                        );
                        return;
                      }

                      viewTenderFile(row.tenderFileObject);
                    }}
                  >
                    📄 View Tender
                  </button>
                ) : (
                  <span className="tender-missing">Not uploaded</span>
                )}
              </td>

              <td>
                <div className="dispatch-action-buttons">
                  <button
                    type="button"
                    className="edit-dispatch-btn"
                    onClick={() => onEdit(row)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-dispatch-btn"
                    onClick={() => onDelete(row)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* =========================
   DELETE CONFIRMATION MODAL
========================= */

function DeleteConfirmationModal({ shipment, onCancel, onConfirm }) {
  return (
    <div className="modal-overlay delete-overlay" onClick={onCancel}>
      <div
        className="delete-confirm-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="delete-modal-icon">!</div>

        <h2 id="delete-modal-title">Delete dispatch?</h2>

        <p>
          Are you sure you want to delete this dispatch? This action will
          remove the dispatch from the current list.
        </p>

        <div className="delete-shipment-details">
          <strong>{shipment.id}</strong>
          <span>{shipment.route}</span>
        </div>

        <div className="delete-modal-actions">
          <button
            type="button"
            className="secondary-action"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            type="button"
            className="confirm-delete-btn"
            onClick={onConfirm}
          >
            Delete Dispatch
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================
   CREATE / EDIT DISPATCH
========================= */

function CreateDispatchModal({ onClose, onSave, initialData, nextId }) {
  const [formData, setFormData] = useState({
    route: initialData?.route || '',
    driver: initialData?.driver || '',
    truck: initialData?.truck || '',
    status: initialData?.status || 'Pending',
    date: initialData?.date || '',
  });

  // Keep actual File object separate from the saved filename
  const [tenderFile, setTenderFile] = useState(
    initialData?.tenderFileObject || null
  );

  const [existingTender, setExistingTender] = useState(
    initialData?.tenderFile || ''
  );

  const [fileError, setFileError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!ALLOWED_TENDER_EXTENSIONS.test(file.name)) {
      setFileError(
        'Unsupported format. Upload PDF, DOC, DOCX, JPG or PNG.'
      );
      e.target.value = '';
      return;
    }

    if (file.size > MAX_TENDER_SIZE) {
      setFileError('File size must be 10 MB or less.');
      e.target.value = '';
      return;
    }

    setTenderFile(file);
    setExistingTender('');
    setFileError('');
    e.target.value = '';
  }

  function removeTender() {
    setTenderFile(null);
    setExistingTender('');
    setFileError('');

    const fileInput = document.getElementById('tender-file-input');
    if (fileInput) fileInput.value = '';
  }

  function handleSubmit(e) {
    e.preventDefault();

    const shipment = {
      id: initialData?.id || `LD-${nextId}`,
      ...formData,
      tenderFile: tenderFile?.name || existingTender || '',
      tenderFileObject: tenderFile,
    };

    onSave(shipment);
  }

  const tenderName = tenderFile?.name || existingTender;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="dispatch-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="dash-kicker">TRANSPORTATION OPERATIONS</span>

            <h2>
              {initialData ? 'Edit dispatch' : 'Create new dispatch'}
            </h2>

            <p>
              {initialData
                ? 'Update shipment details and manage the tender document.'
                : 'Enter shipment details and upload the tender document.'}
            </p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group full-width">
              <label htmlFor="dispatch-route">Route *</label>
              <input
                id="dispatch-route"
                name="route"
                placeholder="Example: Toronto → Chicago"
                value={formData.route}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="dispatch-driver">Driver name *</label>
              <input
                id="dispatch-driver"
                name="driver"
                placeholder="Enter driver name"
                value={formData.driver}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="dispatch-truck">Vehicle number *</label>
              <input
                id="dispatch-truck"
                name="truck"
                placeholder="Example: TRK-204"
                value={formData.truck}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="dispatch-status">Dispatch status</label>
              <select
                id="dispatch-status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="Assigned">Assigned</option>
                <option value="In Transit">In Transit</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="dispatch-date">Dispatch date *</label>
              <input
                id="dispatch-date"
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Tender document</label>

              {!tenderName ? (
                <label
                  className="tender-upload"
                  htmlFor="tender-file-input"
                >
                  <span className="upload-icon">↑</span>
                  <strong>Click to upload tender</strong>
                  <small>
                    PDF, DOC, DOCX, JPG or PNG · Maximum 10 MB
                  </small>

                  <input
                    id="tender-file-input"
                    type="file"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                  />
                </label>
              ) : (
                <div className="tender-file-card">
                  <div className="tender-file-info">
                    <span className="tender-file-icon">📄</span>

                    <div className="tender-file-details">
                      <strong>{tenderName}</strong>
                      <small>
                        {tenderFile
                          ? formatFileSize(tenderFile.size)
                          : 'Existing attachment'}
                      </small>
                    </div>
                  </div>

                  <div className="tender-file-actions">
                    <button
                      type="button"
                      className="view-file-btn"
                      disabled={!tenderFile}
                      onClick={() => viewTenderFile(tenderFile)}
                    >
                      View
                    </button>

                    <label
                      className="change-file-btn"
                      htmlFor="tender-file-input"
                    >
                      Change
                    </label>

                    <button
                      type="button"
                      className="remove-file-btn"
                      onClick={removeTender}
                    >
                      Delete
                    </button>
                  </div>

                  <input
                    id="tender-file-input"
                    type="file"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    className="hidden-file-input"
                  />
                </div>
              )}

              {fileError && (
                <p className="file-error">{fileError}</p>
              )}

              <small className="upload-help">
                {initialData
                  ? 'Keep the current tender, view it, replace it, or delete it.'
                  : 'Tender upload is optional. You can also add it later by editing the dispatch.'}
              </small>
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-action"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="primary-action">
              {initialData ? 'Save changes' : 'Create dispatch'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* =========================
   APPLICATION ROUTES + THEME
========================= */

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('truckplan-theme') || 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('truckplan-theme', theme);
    } catch {
      // Theme still works for the current session.
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((previous) =>
      previous === 'dark' ? 'light' : 'dark'
    );
  }

  return (
    <div className={`site-theme ${theme}-theme`}>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar theme={theme} toggleTheme={toggleTheme} />
              <Home />
            </>
          }
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route
          path="/dashboard"
          element={
            <DashboardPage
              theme={theme}
              toggleTheme={toggleTheme}
            />
          }
        />

        <Route
          path="*"
          element={
            <>
              <Navbar theme={theme} toggleTheme={toggleTheme} />
              <Home />
            </>
          }
        />
      </Routes>
    </div>
  );
}