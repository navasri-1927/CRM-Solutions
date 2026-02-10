import "../styles/dashboard.css";

export default function Dashboard() {
    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <div className="dashboard">
            <h1>Welcome, {user?.name} 👋</h1>
            <p>Your CRM overview</p>

            <div className="cards">
                <div className="card">
                    <h3>Total Customers</h3>
                    <p>120</p>
                </div>

                <div className="card">
                    <h3>Active Leads</h3>
                    <p>45</p>
                </div>

                <div className="card">
                    <h3>Monthly Revenue</h3>
                    <p>₹85,000</p>
                </div>

                <div className="card">
                    <h3>Pending Tasks</h3>
                    <p>8</p>
                </div>
            </div>
        </div>
    );
}
