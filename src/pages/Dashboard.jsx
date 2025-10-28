// src/pages/Dashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useTickets } from '../hooks/useTickets';

const Dashboard = () => {
  const { getStats, loading } = useTickets();
  const stats = getStats();

  if (loading) {
    return (
      <div className="container">
        <div className="flex justify-center items-center py-20">
          <div className="spinner"></div>
          <span className="ml-2">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome to your support dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card card stat-open">
          <div className="stat-number">{stats.total}</div>
          <div className="stat-label">Total Tickets</div>
        </div>
        <div className="stat-card card stat-progress">
          <div className="stat-number">{stats.open}</div>
          <div className="stat-label">Open Tickets</div>
        </div>
        <div className="stat-card card">
          <div className="stat-number">{stats.in_progress}</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-card card stat-closed">
          <div className="stat-number">{stats.closed}</div>
          <div className="stat-label">Resolved Tickets</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="actions-grid">
        <div className="action-card card">
          <h3>Quick Actions</h3>
          <div className="flex flex-col gap-4">
            <Link to="/tickets" className="btn btn-primary text-center">
              Manage All Tickets
            </Link>
            <Link to="/tickets?create=new" className="btn btn-ghost text-center">
              + Create New Ticket
            </Link>
          </div>
        </div>

        <div className="action-card card">
          <h3>Recent Activity</h3>
          <p className="text-gray-600">
            {stats.total === 0 
              ? "No tickets yet. Create your first ticket to get started!" 
              : `You have ${stats.open} open tickets needing attention.`
            }
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;