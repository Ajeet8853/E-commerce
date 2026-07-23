import React from "react";

const Dashboard = () => {
  return (
    <>
      <h3 className="mb-4">Dashboard</h3>

      <div className="row g-3">
        <div className="col-md-3">
          <div className="card text-bg-primary p-3">
            Total Orders
            <h4>120</h4>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-bg-success p-3">
            Products
            <h4>85</h4>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-bg-warning p-3">
            Users
            <h4>240</h4>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-bg-danger p-3">
            Revenue
            <h4>₹45,000</h4>
          </div>
        </div>
          </div>
          <hr />
    </>
  );
};

export default Dashboard;
