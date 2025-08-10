import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  const getLinkClass = (path) =>
    location.pathname === path ? 'sidebar-link active' : 'sidebar-link';

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">LMS</h1>
        <p className="sidebar-subtitle">Lab Monitoring System</p>
      </div>
      <nav className="sidebar-nav">
        <Link to="/" className={getLinkClass('/')}>
          <span>🏠</span> Dashboard
        </Link>
        <Link to="/history" className={getLinkClass('/history')}>
          <span>📊</span> History
        </Link>
        <Link to="/about" className={getLinkClass('/about')}>
          <span>❓</span> About
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;
