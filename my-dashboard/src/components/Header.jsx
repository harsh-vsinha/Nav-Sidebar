const Header = () => {
  return (
    <header className="top-header">
      <div className="header-title">
        <h2>Dashboard Overview</h2>
      </div>
      <div className="header-actions">
        <span className="emoji-btn" title="Notifications">🔔</span>
        <div className="user-profile">
          <span className="avatar">👤</span>
          <span className="username">Admin User</span>
        </div>
      </div>
    </header>
  );
};

export default Header;