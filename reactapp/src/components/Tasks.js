import React, { useState, useEffect } from 'react';
import { taskAPI, plantAPI } from '../services/api';
import Layout from './Layout';
import '../styles/global.css';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [upcomingTasks, setUpcomingTasks] = useState([]);
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    plantId: '',
    taskType: 'WATERING',
    scheduledDate: '',
    priority: 'MEDIUM',
    notes: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    console.log('Component mounted, checking auth...');
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    console.log('Token exists:', !!token);
    console.log('User exists:', !!user);
    if (token && user) {
      fetchTasks();
      fetchPlants();
    } else {
      console.log('No auth found, redirecting to login');
      window.location.href = '/login';
    }
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      console.log('Fetching tasks...');
      const [allTasksRes, upcomingRes] = await Promise.all([
        taskAPI.getTasks(),
        taskAPI.getUpcomingTasks()
      ]);
      console.log('All tasks response:', allTasksRes.data);
      console.log('Upcoming tasks response:', upcomingRes.data);
      setTasks(allTasksRes.data || []);
      setUpcomingTasks(upcomingRes.data || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      console.error('Error details:', error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const fetchPlants = async () => {
    try {
      const response = await plantAPI.getPlants({ page: 0, size: 100 });
      setPlants(response.data?.content || []);
    } catch (error) {
      console.error('Error fetching plants:', error);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.plantId || !formData.scheduledDate) {
      setError('Please fill in all required fields');
      return;
    }
    
    try {
      const taskData = {
        ...formData,
        plantId: parseInt(formData.plantId),
        scheduledDate: new Date(formData.scheduledDate).toISOString()
      };
      
      await taskAPI.addTask(taskData);
      setSuccess('Task added successfully!');
      setShowAddModal(false);
      resetForm();
      fetchTasks();
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Error adding task: ' + (error.response?.data?.message || error.message));
    }
  };

  const resetForm = () => {
    setFormData({
      plantId: '',
      taskType: 'WATERING',
      scheduledDate: '',
      priority: 'MEDIUM',
      notes: ''
    });
    setError('');
  };

  const deleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskAPI.deleteTask(taskId);
        fetchTasks();
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const completeTask = async (taskId) => {
    try {
      await taskAPI.completeTask(taskId);
      fetchTasks();
    } catch (error) {
      console.error('Error completing task:', error);
    }
  };

  const getTaskIcon = (taskType) => {
    const icons = {
      'WATERING': '💧',
      'FERTILIZING': '🌱',
      'PRUNING': '✂️',
      'REPOTTING': '🪴',
      'PEST_CHECK': '🔍'
    };
    return icons[taskType] || '📋';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'HIGH': '#dc3545',
      'MEDIUM': '#ffc107',
      'LOW': '#28a745',
      'URGENT': '#6f42c1'
    };
    return colors[priority] || '#6c757d';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays === -1) return 'Yesterday';
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays <= 7) return `In ${diffDays} days`;
    
    return date.toLocaleDateString();
  };

  const TaskCard = ({ task, showCompleteButton = true }) => (
    <div className={`task-item priority-${task.priority?.toLowerCase()}`} style={{ marginBottom: '12px', borderRadius: '8px', background: 'white', boxShadow: 'var(--shadow)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
        <div style={{ fontSize: '32px' }}>
          {getTaskIcon(task.taskType)}
        </div>
        <div style={{ flex: 1 }}>
          <h4 style={{ marginBottom: '4px', color: 'var(--primary-green)' }}>
            {task.taskType?.replace('_', ' ')}
          </h4>
          <p style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>
            <strong>Plant:</strong> {task.plant?.name}
          </p>
          <p style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>
            <strong>Due:</strong> {formatDate(task.scheduledDate)}
          </p>
          {task.notes && (
            <p style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>
              {task.notes}
            </p>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ 
              fontSize: '12px', 
              padding: '2px 8px', 
              borderRadius: '12px',
              background: getPriorityColor(task.priority) + '20',
              color: getPriorityColor(task.priority),
              fontWeight: '600'
            }}>
              {task.priority} Priority
            </span>
            <span style={{ 
              fontSize: '12px', 
              padding: '2px 8px', 
              borderRadius: '12px',
              background: task.status === 'COMPLETED' ? '#d4edda' : task.status === 'OVERDUE' ? '#f8d7da' : '#fff3cd',
              color: task.status === 'COMPLETED' ? '#155724' : task.status === 'OVERDUE' ? '#721c24' : '#856404'
            }}>
              {task.status}
            </span>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        {showCompleteButton && task.status === 'PENDING' && (
          <button 
            onClick={() => completeTask(task.id)}
            className="btn btn-primary"
            style={{ padding: '8px 16px', fontSize: '12px' }}
          >
            ✓ Complete
          </button>
        )}
        <button 
          onClick={() => deleteTask(task.id)}
          className="btn btn-danger"
          style={{ padding: '8px 12px', fontSize: '12px' }}
        >
          🗑️
        </button>
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="container" style={{ paddingTop: '30px', paddingBottom: '30px' }}>
        <div style={{ marginBottom: '30px' }}>
          <h1 style={{ color: 'var(--primary-green)', marginBottom: '8px', fontSize: '32px' }}>
            📋 Care Tasks
          </h1>
          <p style={{ color: '#666', fontSize: '16px' }}>Manage your plant care schedule and track completed tasks</p>
        </div>

        {/* Tab Navigation */}
        <div style={{ marginBottom: '30px' }}>
          <div style={{ display: 'flex', gap: '4px', background: '#f8f9fa', padding: '4px', borderRadius: '8px', width: 'fit-content' }}>
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`btn ${activeTab === 'upcoming' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '8px 16px', fontSize: '14px' }}
            >
              📅 Upcoming ({upcomingTasks.length})
            </button>
            <button
              onClick={() => setActiveTab('all')}
              className={`btn ${activeTab === 'all' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '8px 16px', fontSize: '14px' }}
            >
              📋 All Tasks ({tasks.length})
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="card">
            {activeTab === 'upcoming' ? (
              <>
                <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  📅 Upcoming Tasks
                </h2>
                {upcomingTasks.length > 0 ? (
                  <div>
                    {upcomingTasks.map(task => (
                      <TaskCard key={task.id} task={task} />
                    ))}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '60px', color: '#666' }}>
                    <div style={{ fontSize: '64px', marginBottom: '20px' }}>✅</div>
                    <h3 style={{ marginBottom: '12px' }}>No upcoming tasks</h3>
                    <p>Great job! You're all caught up with your plant care.</p>
                  </div>
                )}
              </>
            ) : (
              <>
                <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  📋 All Tasks
                </h2>
                {tasks.length > 0 ? (
                  <div>
                    {/* Group tasks by status */}
                    {['PENDING', 'OVERDUE', 'COMPLETED'].map(status => {
                      const statusTasks = tasks.filter(task => task.status === status);
                      if (statusTasks.length === 0) return null;
                      
                      return (
                        <div key={status} style={{ marginBottom: '30px' }}>
                          <h3 style={{ 
                            color: status === 'COMPLETED' ? '#28a745' : status === 'OVERDUE' ? '#dc3545' : '#ffc107',
                            marginBottom: '16px',
                            fontSize: '18px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                          }}>
                            {status === 'COMPLETED' ? '✅' : status === 'OVERDUE' ? '⚠️' : '⏳'} 
                            {status} ({statusTasks.length})
                          </h3>
                          {statusTasks.map(task => (
                            <TaskCard 
                              key={task.id} 
                              task={task} 
                              showCompleteButton={status === 'PENDING'} 
                            />
                          ))}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '60px', color: '#666' }}>
                    <div style={{ fontSize: '64px', marginBottom: '20px' }}>📋</div>
                    <h3 style={{ marginBottom: '12px' }}>No tasks found</h3>
                    <p>Tasks will appear here as you add plants and care schedules.</p>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Quick Stats */}
        <div className="stats-grid" style={{ marginTop: '30px' }}>
          <div className="stat-card">
            <div className="stat-number">{tasks.filter(t => t.status === 'PENDING').length}</div>
            <div className="stat-label">⏳ Pending Tasks</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{tasks.filter(t => t.status === 'COMPLETED').length}</div>
            <div className="stat-label">✅ Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{tasks.filter(t => t.status === 'OVERDUE').length}</div>
            <div className="stat-label">⚠️ Overdue</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{tasks.filter(t => t.priority === 'HIGH').length}</div>
            <div className="stat-label">🔥 High Priority</div>
          </div>
        </div>

        {/* Debug Button */}
        <button 
          onClick={async () => {
            try {
              console.log('Testing API call...');
              const response = await taskAPI.getTasks();
              console.log('API Response:', response);
              alert('API works! Check console for details.');
            } catch (error) {
              console.error('API Error:', error);
              alert('API Error: ' + error.message);
            }
          }}
          style={{ margin: '20px', padding: '10px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          Test API
        </button>

        {/* Add Task FAB */}
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 1000 }}>
          <button
            onClick={() => setShowAddModal(true)}
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: '#2e7d32',
              color: 'white',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            +
          </button>
        </div>

        {/* Success Message */}
        {success && (
          <div style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: '#d4edda',
            color: '#155724',
            padding: '12px 20px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: 1001
          }}>
            ✅ {success}
          </div>
        )}

        {/* Add Task Modal */}
        {showAddModal && (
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
            zIndex: 1002
          }} onClick={() => setShowAddModal(false)}>
            <div style={{
              background: 'white',
              borderRadius: '12px',
              padding: '24px',
              width: '90%',
              maxWidth: '500px',
              maxHeight: '90vh',
              overflow: 'auto'
            }} onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ color: '#2e7d32', margin: 0 }}>📋 Add New Task</h2>
                <button
                  onClick={() => { setShowAddModal(false); resetForm(); }}
                  style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}
                >
                  ×
                </button>
              </div>

              {error && (
                <div style={{ background: '#f8d7da', color: '#721c24', padding: '12px', borderRadius: '8px', marginBottom: '16px' }}>
                  {error}
                </div>
              )}

              <form onSubmit={handleAddTask}>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Plant *</label>
                  <select
                    value={formData.plantId}
                    onChange={(e) => setFormData({...formData, plantId: e.target.value})}
                    style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}
                    required
                  >
                    <option value="">Select a plant</option>
                    {plants.map(plant => (
                      <option key={plant.id} value={plant.id}>{plant.name} ({plant.species?.name})</option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Task Type</label>
                  <select
                    value={formData.taskType}
                    onChange={(e) => setFormData({...formData, taskType: e.target.value})}
                    style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}
                  >
                    <option value="WATERING">💧 Watering</option>
                    <option value="FERTILIZING">🌱 Fertilizing</option>
                    <option value="PRUNING">✂️ Pruning</option>
                    <option value="REPOTTING">🪴 Repotting</option>
                    <option value="PEST_CHECK">🔍 Pest Check</option>
                  </select>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Scheduled Date *</label>
                  <input
                    type="datetime-local"
                    value={formData.scheduledDate}
                    onChange={(e) => setFormData({...formData, scheduledDate: e.target.value})}
                    style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}
                    required
                  />
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({...formData, priority: e.target.value})}
                    style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}
                  >
                    <option value="LOW">🌱 Low</option>
                    <option value="MEDIUM">🕒 Medium</option>
                    <option value="HIGH">🔥 High</option>
                    <option value="URGENT">⚡ Urgent</option>
                  </select>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Notes</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', minHeight: '80px', resize: 'vertical' }}
                    placeholder="Add any additional notes..."
                  />
                </div>

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={() => { setShowAddModal(false); resetForm(); }}
                    style={{ padding: '12px 24px', border: '1px solid #ddd', background: 'white', borderRadius: '8px', cursor: 'pointer' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    style={{ padding: '12px 24px', background: '#2e7d32', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
                  >
                    Add Task
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Tasks;