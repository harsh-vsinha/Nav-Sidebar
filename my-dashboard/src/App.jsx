import Layout from './components/Layout';

function App() {
  return (
    <Layout>
      <div className="dashboard-content">
        <h1 style={{ color: '#1e293b', marginBottom: '30px' }}>Welcome Back! 👋</h1>
        
        <div className="cards-grid">
          <div className="stat-card">
            <h3>Total Expenses</h3>
            <h2>₹45,000</h2>
            <p className="positive">📉 12% less than last month</p>
          </div>
          <div className="stat-card">
            <h3>Fuel Consumption</h3>
            <h2>120 Ltrs</h2>
            <p className="negative">📈 5% more than last month</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default App;

