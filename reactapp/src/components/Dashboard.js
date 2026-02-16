import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { plantAPI, taskAPI } from '../services/api';
import Layout from './Layout';
import '../styles/global.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [plants, setPlants] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      console.log('🔄 Fetching dashboard data...');
      
      // Fetch each API separately to avoid Promise.all failure
      const plantsRes = await plantAPI.getPlants({ page: 0, size: 5 });
      console.log('🌱 Plants response:', plantsRes.data);
      setPlants(Array.isArray(plantsRes.data?.content) ? plantsRes.data.content : []);
      
      const statsRes = await plantAPI.getStats();
      console.log('📊 Stats response:', statsRes.data);
      setStats(statsRes.data || {});
      
      // Try tasks but don't fail if it errors
      try {
        const tasksRes = await taskAPI.getUpcomingTasks();
        console.log('📅 Tasks response:', tasksRes.data);
        setTasks(Array.isArray(tasksRes.data) ? tasksRes.data : []);
      } catch (taskError) {
        console.log('⚠️ Tasks API failed, continuing without tasks:', taskError.message);
        setTasks([]);
      }
      
      console.log('✅ Dashboard data set successfully');
    } catch (error) {
      console.error('❌ Error fetching dashboard data:', error);
      setPlants([]);
      setTasks([]);
      setStats({});
    } finally {
      setLoading(false);
    }
  };

  const completeTask = async (taskId) => {
    try {
      await taskAPI.completeTask(taskId);
      fetchDashboardData();
    } catch (error) {
      console.error('Error completing task:', error);
    }
  };

  if (loading) {
    return <div>Loading dashboard...</div>;
  }

  return (
    <Layout>
      <div className="container" style={{ paddingTop: '30px', paddingBottom: '30px' }}>
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: '30px' }}>
              <h1 style={{ color: 'var(--primary-green)', marginBottom: '8px', fontSize: '32px' }}>
                🌿 Dashboard Overview
              </h1>
              <p style={{ color: '#666', fontSize: '16px' }}>Welcome back, {user.firstName}! Here's your plant care summary.</p>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">{stats.total || 0}</div>
                <div className="stat-label">🌱 Total Plants</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{stats.healthy || 0}</div>
                <div className="stat-label">✅ Healthy Plants</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{stats.needsAttention || 0}</div>
                <div className="stat-label">⚠️ Need Attention</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{stats.sick || 0}</div>
                <div className="stat-label">🩹 Sick Plants</div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
              {/* Recent Plants */}
              <div className="card">
                <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  🌿 Recent Plants
                </h2>
                {plants.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {plants.map(plant => (
                      <div key={plant.id} className="plant-card" style={{ padding: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <h4 className="plant-name" style={{ fontSize: '16px', marginBottom: '4px' }}>{plant.name}</h4>
                            <p style={{ color: '#666', fontSize: '14px', marginBottom: '4px' }}>Species: {plant.species?.name}</p>
                            <p style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>Location: {plant.location}</p>
                          </div>
                          <span className={`health-badge health-${plant.healthStatus?.toLowerCase().replace('_', '-')}`}>
                            {plant.healthStatus?.replace('_', ' ')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>🌱</div>
                    <p>No plants found. Add your first plant to get started!</p>
                  </div>
                )}
              </div>

              {/* Upcoming Tasks */}
              <div className="card">
                <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  📅 Upcoming Tasks
                </h2>
                {Array.isArray(tasks) && tasks.length > 0 ? (
                  <div className="task-list">
                    {tasks.map(task => (
                      <div key={task.id} className={`task-item priority-${task.priority?.toLowerCase()}`}>
                        <div>
                          <h4 style={{ marginBottom: '4px', color: 'var(--primary-green)' }}>{task.taskType?.replace('_', ' ')}</h4>
                          <p style={{ fontSize: '14px', color: '#666', marginBottom: '2px' }}>Plant: {task.plant?.name}</p>
                          <p style={{ fontSize: '14px', color: '#666', marginBottom: '2px' }}>Due: {new Date(task.scheduledDate).toLocaleDateString()}</p>
                          <span style={{ 
                            fontSize: '12px', 
                            padding: '2px 8px', 
                            borderRadius: '12px',
                            background: task.priority === 'HIGH' ? '#fee' : task.priority === 'MEDIUM' ? '#fff3cd' : '#d4edda',
                            color: task.priority === 'HIGH' ? '#721c24' : task.priority === 'MEDIUM' ? '#856404' : '#155724'
                          }}>
                            {task.priority} Priority
                          </span>
                        </div>
                        <button 
                          onClick={() => completeTask(task.id)}
                          className="btn btn-primary"
                          style={{ padding: '6px 12px', fontSize: '12px' }}
                        >
                          Complete
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
                    <p>No upcoming tasks. Great job keeping up with your plant care!</p>
                  </div>
                )}
              </div>
            </div>

            {/* Request Specialist Section */}
            <div className="card" style={{ marginTop: '30px' }}>
              <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px' }}>
                👨🌾 Request Specialist Consultation
              </h2>
              <p style={{ color: '#666', marginBottom: '20px' }}>Get expert advice from our plant care specialists</p>
              <button 
                className="btn btn-primary"
                onClick={() => window.location.href = '/consultations'}
                style={{ padding: '12px 24px' }}
              >
                Request Consultation
              </button>
            </div>
            
            {user.isPremium && (
              <div className="card" style={{ background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)', marginTop: '30px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ fontSize: '48px' }}>🌟</div>
                  <div>
                    <h3 style={{ color: '#333', marginBottom: '8px' }}>Premium Features Available</h3>
                    <p style={{ color: '#666', marginBottom: '0' }}>As a premium user, you have access to specialist consultations and advanced analytics!</p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;