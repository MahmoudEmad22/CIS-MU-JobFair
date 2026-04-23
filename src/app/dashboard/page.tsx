'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Image from 'next/image';
import {
  Users,
  Search,
  Download,
  LogOut,
  FileText,
  Calendar,
  Layers,
  Code
} from 'lucide-react';

interface Application {
  id: string;
  full_name: string;
  email: string;
  phone_number: string;
  study_level: string;
  department: string;
  tech_field: string;
  tech_field_other: string | null;
  cv_url: string;
  cv_filename: string;
  created_at: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [applications, setApplications] = useState<Application[]>([]);
  const [filteredApps, setFilteredApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState('All');
  const [filterLevel, setFilterLevel] = useState('All');
  const [filterTech, setFilterTech] = useState('All');
  const [stats, setStats] = useState({ total: 0, today: 0 });

  useEffect(() => {
    checkUser();
  }, []);

  useEffect(() => {
    const term = searchTerm.toLowerCase();
    const filtered = applications.filter(app => {
      const matchesSearch = 
        app.full_name.toLowerCase().includes(term) ||
        app.email.toLowerCase().includes(term) ||
        app.department.toLowerCase().includes(term) ||
        app.tech_field.toLowerCase().includes(term);
      
      const matchesDept = filterDept === 'All' || app.department === filterDept;
      const matchesLevel = filterLevel === 'All' || app.study_level === filterLevel;
      const matchesTech = filterTech === 'All' || 
        app.tech_field === filterTech || 
        (filterTech === 'Other' && app.tech_field === 'Other');

      return matchesSearch && matchesDept && matchesLevel && matchesTech;
    });
    setFilteredApps(filtered);
  }, [searchTerm, filterDept, filterLevel, filterTech, applications]);

  async function checkUser() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.push('/dashboard/login');
      return;
    }
    fetchApplications();
  }

  async function fetchApplications() {
    try {
      const { data, error } = await supabase
        .from('applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setApplications(data || []);
      setFilteredApps(data || []);

      const today = new Date().toISOString().split('T')[0];
      const todayApps = data?.filter(app => app.created_at.startsWith(today)).length || 0;

      setStats({
        total: data?.length || 0,
        today: todayApps
      });
    } catch (err) {
      console.error('Error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push('/dashboard/login');
  }

  function exportToCSV() {
    const headers = ['Full Name', 'Email', 'Phone', 'Study Level', 'Department', 'Tech Field', 'Created At', 'CV Link'];
    const rows = filteredApps.map(app => [
      app.full_name,
      app.email,
      app.phone_number,
      app.study_level,
      app.department,
      app.tech_field === 'Other' ? app.tech_field_other : app.tech_field,
      new Date(app.created_at).toLocaleDateString(),
      app.cv_url
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `applications_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  if (loading) {
    return (
      <main className="dashboard-loading">
        <div className="loading-content animate-pulse">
          <div className="spinner"></div>
          <p>Loading Dashboard...</p>
        </div>
        <style jsx>{`
          .dashboard-loading {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .loading-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1rem;
            color: var(--text-muted);
          }
          .spinner {
            width: 3rem;
            height: 3rem;
            border-radius: 50%;
            border: 3px solid rgba(255,255,255,0.1);
            border-top-color: var(--primary);
            animation: spin 1s infinite linear;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          .animate-pulse {
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}</style>
      </main>
    );
  }

  return (
    <div className="dashboard-root">
      {/* Sidebar/Navbar */}
      <nav className="glass sticky-nav">
        <div className="nav-content">
          <div className="nav-brand">
            <Image src="/logo-white-or.png" alt="Logo" width={140} height={35} priority />
            <div className="nav-divider"></div>
            <h1 className="nav-title">Dashboard</h1>
          </div>
          <button onClick={handleLogout} className="btn-logout text-muted">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      <main className="dashboard-main animate-fade-in">
        {/* Stats Section */}
        <section className="stats-grid">
          <div className="glass stat-card">
            <div className="stat-icon-wrapper blue-glow">
              <Users size={28} className="icon-blue" />
            </div>
            <div className="stat-info">
              <p className="stat-label">Total Applications</p>
              <h2 className="stat-value">{stats.total}</h2>
            </div>
          </div>
          <div className="glass stat-card">
            <div className="stat-icon-wrapper orange-glow">
              <Calendar size={28} className="icon-orange" />
            </div>
            <div className="stat-info">
              <p className="stat-label">Received Today</p>
              <h2 className="stat-value">{stats.today}</h2>
            </div>
          </div>
        </section>

        {/* Toolbar Section */}
        <section className="toolbar-section">
          <div className="toolbar-top">
            <div className="search-wrapper">
              <input
                type="text"
                placeholder="Search applicants..."
                className="dashboard-input search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button onClick={exportToCSV} className="btn btn-secondary btn-export">
              <Download size={18} />
              Export CSV
            </button>
          </div>

          <div className="filters-bar">
            <div className="filter-group">
              <label className="filter-label">Department</label>
              <select 
                value={filterDept} 
                onChange={(e) => setFilterDept(e.target.value)}
                className="dashboard-input filter-select"
              >
                <option value="All">All Departments</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Systems">Information Systems</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Medical Informatics">Medical Informatics</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Artificial Intelligence">Artificial Intelligence</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Study Level</label>
              <select 
                value={filterLevel} 
                onChange={(e) => setFilterLevel(e.target.value)}
                className="dashboard-input filter-select"
              >
                <option value="All">All Levels</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Tech Field</label>
              <select 
                value={filterTech} 
                onChange={(e) => setFilterTech(e.target.value)}
                className="dashboard-input filter-select"
              >
                <option value="All">All Tech Fields</option>
                <option value="Web Development">Web Development</option>
                <option value="Mobile Development">Mobile Development</option>
                <option value="Data Science">Data Science</option>
                <option value="AI / Machine Learning">AI / Machine Learning</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Cloud Computing">Cloud Computing</option>
                <option value="DevOps">DevOps</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Game Development">Game Development</option>
                <option value="Embedded Systems">Embedded Systems</option>
                <option value="Blockchain">Blockchain</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {(filterDept !== 'All' || filterLevel !== 'All' || filterTech !== 'All' || searchTerm !== '') && (
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setFilterDept('All');
                  setFilterLevel('All');
                  setFilterTech('All');
                }}
                className="clear-filters"
              >
                Clear All
              </button>
            )}
          </div>
        </section>

        {/* Table Section */}
        <div className="glass table-container">
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Applicant Profile</th>
                  <th>Department & Level</th>
                  <th>Tech Specialization</th>
                  <th>Date Applied</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApps.length > 0 ? (
                  filteredApps.map((app) => (
                    <tr key={app.id} className="table-row">
                      <td className="cell-profile">
                        <div className="profile-name">{app.full_name}</div>
                        <div className="profile-email">{app.email}</div>
                        <div className="profile-phone">{app.phone_number}</div>
                      </td>
                      <td className="cell-dept">
                        <div className="flex-center gap-sm mb-xs text-light">
                          <Layers size={14} className="icon-blue" />
                          <span className="badge badge-primary">{app.department}</span>
                        </div>
                        <div className="text-xs text-muted mt-sm">
                          <span className="badge badge-outline">{app.study_level}</span>
                        </div>
                      </td>
                      <td className="cell-tech">
                        <div className="flex-center gap-sm">
                          <Code size={14} className="icon-orange" />
                          <span className="badge badge-secondary">
                            {app.tech_field === 'Other' ? app.tech_field_other : app.tech_field}
                          </span>
                        </div>
                      </td>
                      <td className="cell-date">
                        {new Date(app.created_at).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                      <td className="cell-actions text-right">
                        <a
                          href={app.cv_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-download"
                        >
                          <FileText size={16} />
                          <span>View CV</span>
                        </a>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="empty-state">
                      <Users size={48} className="empty-icon" />
                      <p>No applications match your filtering criteria.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <style jsx>{`
        .dashboard-root {
          min-height: 100vh;
        }

        /* Nav */
        .sticky-nav {
          position: sticky;
          top: 0;
          z-index: 50;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--border);
          border-radius: 0;
        }

        .nav-content {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-brand {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .nav-divider {
          height: 1.5rem;
          width: 1px;
          background: rgba(255,255,255,0.15);
        }

        .nav-title {
          font-size: 1.25rem;
          font-weight: 700;
          background: linear-gradient(to bottom, #ffffff 0%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: -0.01em;
        }

        .btn-logout {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: none;
          border: none;
          color: var(--text-muted);
          font-weight: 600;
          font-size: 0.9375rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-logout:hover {
          color: var(--error);
        }

        /* Layout */
        .dashboard-main {
          max-width: 1280px;
          margin: 0 auto;
          padding: 2.5rem 1.5rem;
        }

        /* Stats */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        .stat-card {
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1.25rem;
          border-radius: 1.25rem;
        }

        .stat-icon-wrapper {
          padding: 1rem;
          border-radius: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .blue-glow {
          background: rgba(59, 130, 246, 0.1);
          box-shadow: inset 0 0 20px rgba(59, 130, 246, 0.05);
        }

        .orange-glow {
          background: rgba(249, 115, 22, 0.1);
          box-shadow: inset 0 0 20px rgba(249, 115, 22, 0.05);
        }

        .icon-blue {
          color: var(--primary);
        }

        .icon-orange {
          color: var(--secondary);
        }

        .stat-info {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--text-muted);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .stat-value {
          font-size: 2.5rem;
          font-weight: 800;
          line-height: 1;
          margin-top: 0.25rem;
        }

        /* Toolbar */
        .toolbar-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .toolbar-top {
          display: flex;
          flex-direction: column;
          gap: 1.3rem;
        }

        @media (min-width: 768px) {
          .toolbar-top {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
        }

        .search-wrapper {
          position: relative;
          width: 100%;
          max-width: 400px;
        }

        .search-input {
          padding-left: 2.75rem !important;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cpath d='m21 21-4.3-4.3'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: left 1rem center;
        }

        .btn-export {
          width: 100%;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
        }

        @media (min-width: 768px) {
          .btn-export {
            width: auto;
          }
        }

        .filters-bar {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1.25rem;
          align-items: flex-end;
          background: rgba(255, 255, 255, 0.03);
          padding: 1.5rem;
          border-radius: 1.25rem;
          border: 1px solid var(--border);
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.02);
        }

        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 0.625rem;
        }

        .filter-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 0;
        }

        .filter-select {
          appearance: none;
          padding: 0.625rem 2.5rem 0.625rem 1rem !important;
          font-size: 0.875rem !important;
          cursor: pointer;
          background-color: rgba(15, 23, 42, 0.5) !important;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
        }

        .clear-filters {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border);
          color: var(--text-muted);
          font-size: 0.8125rem;
          font-weight: 700;
          cursor: pointer;
          padding: 0.625rem 1.25rem;
          border-radius: 0.75rem;
          transition: all 0.2s;
          height: fit-content;
          align-self: flex-end;
          margin-bottom: 0;
        }

        .clear-filters:hover {
          color: white;
          background: rgba(248, 113, 113, 0.1);
          border-color: var(--error);
        }

        /* Table */
        .table-container {
          border-radius: 1.25rem;
          overflow: hidden;
        }

        .table-responsive {
          overflow-x: auto;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .data-table th {
          background: rgba(255,255,255,0.02);
          padding: 1.25rem 1.5rem;
          font-size: 0.8125rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-bottom: 1px solid var(--border);
        }

        .table-row {
          transition: background 0.2s;
          border-bottom: 1px solid rgba(255,255,255,0.03);
        }

        .table-row:last-child {
          border-bottom: none;
        }

        .table-row:hover {
          background: rgba(255, 255, 255, 0.03);
        }

        .data-table td {
          padding: 1.25rem 1.5rem;
          vertical-align: middle;
        }

        .cell-profile {
          display: flex;
          flex-direction: column;
          gap: 0.125rem;
        }

        .profile-name {
          font-weight: 600;
          font-size: 1.0625rem;
        }

        .profile-email, .profile-phone {
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        .cell-date {
          font-size: 0.9375rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .text-right {
          text-align: right;
        }

        /* Badges */
        .badge {
          display: inline-flex;
          align-items: center;
          padding: 0.35rem 0.75rem;
          border-radius: 2rem;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.025em;
          white-space: nowrap;
        }

        .badge-primary {
          background: rgba(59, 130, 246, 0.15);
          color: #60a5fa;
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        .badge-secondary {
          background: rgba(249, 115, 22, 0.15);
          color: #fb923c;
          border: 1px solid rgba(249, 115, 22, 0.2);
        }

        .badge-outline {
          background: rgba(255,255,255,0.03);
          color: var(--text-muted);
          border: 1px solid rgba(255,255,255,0.1);
        }

        /* Utilities */
        .flex-center {
          display: flex;
          align-items: center;
        }
        
        .gap-sm {
          gap: 0.5rem;
        }
        
        .mb-xs {
          margin-bottom: 0.25rem;
        }
        
        .mt-sm {
          margin-top: 0.375rem;
        }

        /* Actions */
        .btn-download {
          display: inline-flex;
          align-items: center;
          gap: 0.375rem;
          color: var(--primary);
          background: rgba(59, 130, 246, 0.1);
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          font-weight: 600;
          font-size: 0.875rem;
          text-decoration: none;
          transition: all 0.2s;
        }

        .btn-download:hover {
          background: var(--primary);
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }

        /* Empty State */
        .empty-state {
          text-align: center;
          padding: 5rem 1.5rem !important;
          color: var(--text-muted);
        }

        .empty-icon {
          opacity: 0.2;
          margin-bottom: 1rem;
        }

        .animate-fade-in {
          animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
