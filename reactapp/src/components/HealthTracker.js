import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { plantAPI } from '../services/api';
import Layout from './Layout';
import '../styles/global.css';

const HealthTracker = () => {
  const { plantId } = useParams();
  const [plant, setPlant] = useState(null);
  const [healthRecords, setHealthRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    previousStatus: '',
    currentStatus: '',
    symptoms: '',
    treatment: '',
    notes: ''
  });

  useEffect(() => {
    fetchData();
  }, [plantId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Mock data for health tracking
      setPlant({
        id: plantId,
        name: 'My Monstera',
        species: { name: 'Monstera Deliciosa' },
        healthStatus: 'HEALTHY',
        location: 'Living Room'
      });
      
      setHealthRecords([
        {
          id: 1,
          previousStatus: 'NEEDS_ATTENTION',
          currentStatus: 'HEALTHY',
          symptoms: 'Yellow leaves, drooping',
          treatment: 'Reduced watering frequency, improved drainage',
          notes: 'Plant responded well to treatment',
          recordedDate: '2024-01-15T10:00:00'
        },
        {
          id: 2,
          previousStatus: 'HEALTHY',
          currentStatus: 'NEEDS_ATTENTION',
          symptoms: 'Brown leaf tips',
          treatment: 'Increased humidity, moved away from heater',
          notes: 'Monitoring progress',
          recordedDate: '2024-01-10T14:30:00'
        }
      ]);
    } catch (error) {
      console.error('Error fetching health data:', error);
    } finally {
      setLoading(false);
    }
  };

  const addHealthRecord = async (e) => {
    e.preventDefault();
    try {
      const newRecord = {
        id: Date.now(),
        ...formData,
        recordedDate: new Date().toISOString()
      };
      setHealthRecords([newRecord, ...healthRecords]);
      setShowModal(false);
      setFormData({
        previousStatus: '',
        currentStatus: '',
        symptoms: '',
        treatment: '',
        notes: ''
      });
    } catch (error) {
      console.error('Error adding health record:', error);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'HEALTHY': '#28a745',
      'NEEDS_ATTENTION': '#ffc107',
      'SICK': '#dc3545',
      'RECOVERING': '#17a2b8',
      'CRITICAL': '#6f42c1'
    };
    return colors[status] || '#6c757d';
  };

  const getStatusIcon = (status) => {
    const icons = {
      'HEALTHY': '✅',
      'NEEDS_ATTENTION': '⚠️',
      'SICK': '🤒',
      'RECOVERING': '🔄',
      'CRITICAL': '🚨'
    };
    return icons[status] || '❓';
  };

  if (loading) {
    return (
      <Layout>
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container" style={{ paddingTop: '30px', paddingBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <div>
            <h1 style={{ color: 'var(--primary-green)', marginBottom: '8px', fontSize: '32px' }}>
              🏥 Health Tracker
            </h1>
            <p style={{ color: '#666', fontSize: '16px' }}>
              Monitor and track the health of {plant?.name}
            </p>
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="btn btn-primary"
          >
            + Add Health Record
          </button>
        </div>

        {/* Current Plant Status */}
        <div className="card" style={{ marginBottom: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: 'var(--gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px'
            }}>
              🌱
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ marginBottom: '8px', color: 'var(--primary-green)' }}>{plant?.name}</h2>
              <p style={{ color: '#666', marginBottom: '8px' }}>
                <strong>Species:</strong> {plant?.species?.name}
              </p>
              <p style={{ color: '#666', marginBottom: '12px' }}>
                <strong>Location:</strong> {plant?.location}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '20px' }}>{getStatusIcon(plant?.healthStatus)}</span>
                <span style={{
                  padding: '6px 16px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '600',
                  background: getStatusColor(plant?.healthStatus) + '20',
                  color: getStatusColor(plant?.healthStatus)
                }}>
                  {plant?.healthStatus?.replace('_', ' ')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Health Timeline */}
        <div className="card">
          <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            📊 Health Timeline
          </h2>
          
          {healthRecords.length > 0 ? (
            <div style={{ position: 'relative' }}>
              {/* Timeline line */}
              <div style={{
                position: 'absolute',
                left: '20px',
                top: '0',
                bottom: '0',
                width: '2px',
                background: 'var(--border-light)'
              }}></div>
              
              {healthRecords.map((record, index) => (
                <div key={record.id} style={{ 
                  position: 'relative', 
                  paddingLeft: '60px', 
                  paddingBottom: index === healthRecords.length - 1 ? '0' : '30px' 
                }}>
                  {/* Timeline dot */}
                  <div style={{
                    position: 'absolute',
                    left: '12px',
                    top: '8px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: getStatusColor(record.currentStatus),
                    border: '3px solid white',
                    boxShadow: '0 0 0 2px var(--border-light)'
                  }}></div>
                  
                  <div className="card" style={{ margin: '0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                          <span style={{ fontSize: '16px' }}>{getStatusIcon(record.previousStatus)}</span>
                          <span style={{ fontSize: '20px' }}>→</span>
                          <span style={{ fontSize: '16px' }}>{getStatusIcon(record.currentStatus)}</span>
                          <div>
                            <span style={{
                              padding: '2px 8px',
                              borderRadius: '12px',
                              fontSize: '12px',
                              fontWeight: '600',
                              background: getStatusColor(record.currentStatus) + '20',
                              color: getStatusColor(record.currentStatus)
                            }}>
                              {record.currentStatus.replace('_', ' ')}
                            </span>
                          </div>
                        </div>
                      </div>
                      <span style={{ fontSize: '14px', color: '#666' }}>
                        {new Date(record.recordedDate).toLocaleDateString()}
                      </span>
                    </div>
                    
                    {record.symptoms && (
                      <div style={{ marginBottom: '12px' }}>
                        <h4 style={{ fontSize: '14px', marginBottom: '4px', color: 'var(--primary-green)' }}>
                          🔍 Symptoms Observed
                        </h4>
                        <p style={{ fontSize: '14px', color: '#666', background: '#fff3cd', padding: '8px', borderRadius: '6px' }}>
                          {record.symptoms}
                        </p>
                      </div>
                    )}
                    
                    {record.treatment && (
                      <div style={{ marginBottom: '12px' }}>
                        <h4 style={{ fontSize: '14px', marginBottom: '4px', color: 'var(--primary-green)' }}>
                          💊 Treatment Applied
                        </h4>
                        <p style={{ fontSize: '14px', color: '#666', background: '#d4edda', padding: '8px', borderRadius: '6px' }}>
                          {record.treatment}
                        </p>
                      </div>
                    )}
                    
                    {record.notes && (
                      <div>
                        <h4 style={{ fontSize: '14px', marginBottom: '4px', color: 'var(--primary-green)' }}>
                          📝 Notes
                        </h4>
                        <p style={{ fontSize: '14px', color: '#666', background: '#f8f9fa', padding: '8px', borderRadius: '6px' }}>
                          {record.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px', color: '#666' }}>
              <div style={{ fontSize: '64px', marginBottom: '20px' }}>📊</div>
              <h3 style={{ marginBottom: '12px' }}>No health records yet</h3>
              <p>Start tracking your plant's health by adding the first health record.</p>
            </div>
          )}
        </div>

        {/* Add Health Record Modal */}
        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Add Health Record</h2>
                <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
              </div>
              <form onSubmit={addHealthRecord}>
                <div className="form-group">
                  <label className="form-label">Previous Health Status</label>
                  <select
                    value={formData.previousStatus}
                    onChange={(e) => setFormData({...formData, previousStatus: e.target.value})}
                    className="form-control"
                    required
                  >
                    <option value="">Select previous status...</option>
                    <option value="HEALTHY">Healthy</option>
                    <option value="NEEDS_ATTENTION">Needs Attention</option>
                    <option value="SICK">Sick</option>
                    <option value="RECOVERING">Recovering</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Current Health Status</label>
                  <select
                    value={formData.currentStatus}
                    onChange={(e) => setFormData({...formData, currentStatus: e.target.value})}
                    className="form-control"
                    required
                  >
                    <option value="">Select current status...</option>
                    <option value="HEALTHY">Healthy</option>
                    <option value="NEEDS_ATTENTION">Needs Attention</option>
                    <option value="SICK">Sick</option>
                    <option value="RECOVERING">Recovering</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Symptoms Observed</label>
                  <textarea
                    value={formData.symptoms}
                    onChange={(e) => setFormData({...formData, symptoms: e.target.value})}
                    className="form-control"
                    rows="3"
                    placeholder="Describe any symptoms you've noticed..."
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Treatment Applied</label>
                  <textarea
                    value={formData.treatment}
                    onChange={(e) => setFormData({...formData, treatment: e.target.value})}
                    className="form-control"
                    rows="3"
                    placeholder="Describe the treatment or care actions taken..."
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Additional Notes</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="form-control"
                    rows="2"
                    placeholder="Any additional observations or notes..."
                  />
                </div>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                  <button 
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Add Health Record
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

export default HealthTracker;