import React, { useState, useEffect } from 'react';
import Layout from './Layout';
import '../styles/global.css';
import { adminAPI } from '../services/api';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('analytics');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Use adminAPI (axios instance) so baseURL + auth token are handled consistently
      const [usersRes, analyticsRes] = await Promise.all([
        adminAPI.getAllUsers(),
        adminAPI.getSystemAnalytics(),
      ]);

      setUsers(usersRes?.data || []);
      setAnalytics(analyticsRes?.data || {});
    } catch (error) {
      console.error('Error fetching admin data:', error);
      setUsers([]);
      setAnalytics({
        users: { total: 0, active: 0, premium: 0, specialists: 0 },
        plants: { total: 0 },
        tasks: { total: 0, completed: 0 },
        consultations: { total: 0 },
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleUserActive = async (userId) => {
    try {
      await adminAPI.toggleUserActive(userId);
      setUsers((prev) =>
        prev.map((user) =>
          user.id === userId ? { ...user, isActive: !user.isActive } : user
        )
      );
    } catch (error) {
      console.error('Error toggling user active status:', error);
    }
  };

  const toggleUserPremium = async (userId) => {
    try {
      await adminAPI.toggleUserPremium(userId);
      setUsers((prev) =>
        prev.map((user) =>
          user.id === userId ? { ...user, isPremium: !user.isPremium } : user
        )
      );
    } catch (error) {
      console.error('Error toggling user premium status:', error);
    }
  };

  const updateUserRole = async (userId, newRole) => {
    try {
      await adminAPI.updateUserRole(userId, newRole);
      setUsers((prev) =>
        prev.map((user) => (user.id === userId ? { ...user, role: newRole } : user))
      );
    } catch (error) {
      console.error('Error updating user role:', error);
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;
    try {
      await adminAPI.deleteUser(userId);
      setUsers((prev) => prev.filter((user) => user.id !== userId));
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const getRoleColor = (role) => {
    const colors = {
      PLANT_OWNER: '#28a745',
      SPECIALIST: '#17a2b8',
      ADMIN: '#dc3545',
    };
    return colors[role] || '#6c757d';
  };

  // helper safe percent calc
  const percent = (num, den) => {
    if (!den || den === 0) return 0;
    return Math.round((num / den) * 100);
  };

  return (
    <Layout>
      <div className="container" style={{ paddingTop: '30px', paddingBottom: '30px' }}>
        <div style={{ marginBottom: '30px' }}>
          <h1 style={{ color: 'var(--primary-green)', marginBottom: '8px', fontSize: '32px' }}>
            👨💼 Admin Dashboard
          </h1>
          <p style={{ color: '#666', fontSize: '16px' }}>System administration and user management</p>
        </div>

        {/* Tab Navigation */}
        <div style={{ marginBottom: '30px' }}>
          <div style={{ display: 'flex', gap: '4px', background: '#f8f9fa', padding: '4px', borderRadius: '8px', width: 'fit-content' }}>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`btn ${activeTab === 'analytics' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '8px 16px', fontSize: '14px' }}
            >
              📊 System Analytics
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`btn ${activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '8px 16px', fontSize: '14px' }}
            >
              👥 User Management
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : (
          <>
            {activeTab === 'analytics' && (
              <>
                {/* System Analytics */}
                <div className="stats-grid" style={{ marginBottom: '30px' }}>
                  <div className="stat-card">
                    <div className="stat-number">{analytics.users?.total || 0}</div>
                    <div className="stat-label">👥 Total Users</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">{analytics.users?.active || 0}</div>
                    <div className="stat-label">✅ Active Users</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">{analytics.users?.premium || 0}</div>
                    <div className="stat-label">⭐ Premium Users</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">{analytics.users?.specialists || 0}</div>
                    <div className="stat-label">👨🌾 Specialists</div>
                  </div>
                </div>

                <div className="stats-grid" style={{ marginBottom: '30px' }}>
                  <div className="stat-card">
                    <div className="stat-number">{analytics.plants?.total || 0}</div>
                    <div className="stat-label">🌱 Total Plants</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">{analytics.tasks?.total || 0}</div>
                    <div className="stat-label">📋 Total Tasks</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">{analytics.tasks?.completed || 0}</div>
                    <div className="stat-label">✅ Completed Tasks</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">{analytics.consultations?.total || 0}</div>
                    <div className="stat-label">👨🌾 Consultations</div>
                  </div>
                </div>

                {/* Platform Health */}
                <div className="card">
                  <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px' }}>📈 Platform Health</h2>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                    <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                      <h4 style={{ marginBottom: '12px', color: 'var(--primary-green)' }}>User Engagement</h4>

                      <div style={{ marginBottom: '8px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span>Active Users</span>
                          <span>{percent(analytics.users?.active || 0, analytics.users?.total || 0)}%</span>
                        </div>
                        <div style={{ background: '#e9ecef', height: '8px', borderRadius: '4px' }}>
                          <div style={{
                            background: 'var(--primary-green)',
                            height: '100%',
                            width: `${percent(analytics.users?.active || 0, analytics.users?.total || 0)}%`,
                            borderRadius: '4px'
                          }}></div>
                        </div>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span>Premium Conversion</span>
                          <span>{percent(analytics.users?.premium || 0, analytics.users?.total || 0)}%</span>
                        </div>
                        <div style={{ background: '#e9ecef', height: '8px', borderRadius: '4px' }}>
                          <div style={{
                            background: '#ffc107',
                            height: '100%',
                            width: `${percent(analytics.users?.premium || 0, analytics.users?.total || 0)}%`,
                            borderRadius: '4px'
                          }}></div>
                        </div>
                      </div>
                    </div>

                    <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                      <h4 style={{ marginBottom: '12px', color: 'var(--primary-green)' }}>Task Completion</h4>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span>Completion Rate</span>
                          <span>{percent(analytics.tasks?.completed || 0, analytics.tasks?.total || 0)}%</span>
                        </div>

                        <div style={{ background: '#e9ecef', height: '8px', borderRadius: '4px' }}>
                          <div style={{
                            background: '#28a745',
                            height: '100%',
                            width: `${percent(analytics.tasks?.completed || 0, analytics.tasks?.total || 0)}%`,
                            borderRadius: '4px'
                          }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'users' && (
              <div className="card">
                <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px' }}>👥 User Management</h2>

                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid #e9ecef' }}>
                        <th style={{ padding: '12px', textAlign: 'left', color: 'var(--primary-green)' }}>User</th>
                        <th style={{ padding: '12px', textAlign: 'left', color: 'var(--primary-green)' }}>Role</th>
                        <th style={{ padding: '12px', textAlign: 'center', color: 'var(--primary-green)' }}>Status</th>
                        <th style={{ padding: '12px', textAlign: 'center', color: 'var(--primary-green)' }}>Premium</th>
                        <th style={{ padding: '12px', textAlign: 'center', color: 'var(--primary-green)' }}>Joined</th>
                        <th style={{ padding: '12px', textAlign: 'center', color: 'var(--primary-green)' }}>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} style={{ borderBottom: '1px solid #e9ecef' }}>
                          <td style={{ padding: '12px' }}>
                            <div>
                              <div style={{ fontWeight: '600', marginBottom: '2px' }}>{user.firstName} {user.lastName}</div>
                              <div style={{ fontSize: '14px', color: '#666' }}>{user.email}</div>
                            </div>
                          </td>

                          <td style={{ padding: '12px' }}>
                            <select
                              value={user.role}
                              onChange={(e) => updateUserRole(user.id, e.target.value)}
                              style={{
                                padding: '4px 8px',
                                borderRadius: '4px',
                                border: '1px solid #ddd',
                                background: getRoleColor(user.role) + '20',
                                color: getRoleColor(user.role),
                                fontSize: '12px',
                                fontWeight: '600'
                              }}
                            >
                              <option value="PLANT_OWNER">Plant Owner</option>
                              <option value="SPECIALIST">Specialist</option>
                              <option value="ADMIN">Admin</option>
                            </select>
                          </td>

                          <td style={{ padding: '12px', textAlign: 'center' }}>
                            <button
                              onClick={() => toggleUserActive(user.id)}
                              style={{
                                padding: '4px 12px',
                                borderRadius: '20px',
                                border: 'none',
                                fontSize: '12px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                background: user.isActive ? '#d4edda' : '#f8d7da',
                                color: user.isActive ? '#155724' : '#721c24'
                              }}
                            >
                              {user.isActive ? 'Active' : 'Inactive'}
                            </button>
                          </td>

                          <td style={{ padding: '12px', textAlign: 'center' }}>
                            <button
                              onClick={() => toggleUserPremium(user.id)}
                              style={{
                                padding: '4px 12px',
                                borderRadius: '20px',
                                border: 'none',
                                fontSize: '12px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                background: user.isPremium ? '#fff3cd' : '#e9ecef',
                                color: user.isPremium ? '#856404' : '#6c757d'
                              }}
                            >
                              {user.isPremium ? '⭐ Premium' : 'Standard'}
                            </button>
                          </td>

                          <td style={{ padding: '12px', textAlign: 'center', fontSize: '14px', color: '#666' }}>
                            {user.createdDate ? new Date(user.createdDate).toLocaleDateString() : '-'}
                          </td>

                          <td style={{ padding: '12px', textAlign: 'center' }}>
                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                              <button
                                className="btn btn-secondary"
                                style={{ padding: '4px 8px', fontSize: '12px' }}
                                onClick={() => {
                                  setSelectedUser(user);
                                  setShowUserModal(true);
                                }}
                              >
                                View Details
                              </button>
                              <button
                                className="btn btn-danger"
                                style={{ padding: '4px 8px', fontSize: '12px' }}
                                onClick={() => deleteUser(user.id)}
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
              </div>
            )}
          </>
        )}

        {/* User Details Modal */}
        {showUserModal && selectedUser && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}>
            <div className="card" style={{ maxWidth: '500px', width: '90%', margin: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ color: 'var(--primary-green)', margin: 0 }}>User Details</h3>
                <button
                  onClick={() => setShowUserModal(false)}
                  style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}
                >
                  ×
                </button>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Name:</strong> {selectedUser.firstName} {selectedUser.lastName}
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Email:</strong> {selectedUser.email}
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Role:</strong>
                  <span style={{
                    marginLeft: '8px',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    background: getRoleColor(selectedUser.role) + '20',
                    color: getRoleColor(selectedUser.role),
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {String(selectedUser.role || '').replace('_', ' ')}
                  </span>
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Status:</strong>
                  <span style={{
                    marginLeft: '8px',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    background: selectedUser.isActive ? '#d4edda' : '#f8d7da',
                    color: selectedUser.isActive ? '#155724' : '#721c24',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {selectedUser.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Premium:</strong>
                  <span style={{
                    marginLeft: '8px',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    background: selectedUser.isPremium ? '#fff3cd' : '#e9ecef',
                    color: selectedUser.isPremium ? '#856404' : '#6c757d',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {selectedUser.isPremium ? '⭐ Premium' : 'Standard'}
                  </span>
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Joined:</strong> {selectedUser.createdDate ? new Date(selectedUser.createdDate).toLocaleDateString() : '-'}
                </div>
              </div>

              <button
                className="btn btn-primary"
                onClick={() => setShowUserModal(false)}
                style={{ width: '100%' }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminDashboard;
