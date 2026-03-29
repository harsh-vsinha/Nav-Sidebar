import Sidebar from './Sidebar';
import Header from './Header';

// eslint-disable-next-line react/prop-types
const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-wrapper">
        <Header />
        <main className="content-area">
          {children} 
        </main>
      </div>
    </div>
  );
};

export default Layout;