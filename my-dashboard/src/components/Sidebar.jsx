const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>My Dashboard</h2>
      </div>
      <nav className="sidebar-nav">
        <ul>
          <li className="active">
            <span className="menu-icon">🏠</span> 
            <span>Overview</span>
          </li>
          <li>
            <span className="menu-icon">💳</span> 
            <span>Expense Manager</span>
          </li>
          <li>
            <span className="menu-icon">⛽</span> 
            <span>Fuel Analytics</span>
          </li>
          <li>
            <span className="menu-icon">⚙️</span> 
            <span>Settings</span>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;