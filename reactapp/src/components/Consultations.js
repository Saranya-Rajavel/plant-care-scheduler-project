import React, { useState, useEffect } from 'react';
import { consultationAPI, plantAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Layout from './Layout';
import '../styles/global.css';

const Consultations = () => {
  const { user } = useAuth();
  const [consultations, setConsultations] = useState([]);
  const [plants, setPlants] = useState([]);
  const [specialists, setSpecialists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedPlant, setSelectedPlant] = useState('');
  const [selectedSpecialist, setSelectedSpecialist] = useState('');

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Get plants first
      const plantsRes = await plantAPI.getPlants({ page: 0, size: 100 });
      setPlants(plantsRes.data.content || []);
      
      // Get specialists
      const specialistsRes = await consultationAPI.getSpecialists();
      setSpecialists(specialistsRes.data || []);
      
      // Get consultations from API
      let consultationsData = [];
      try {
        const consultationsRes = await consultationAPI.getMyConsultations();
        consultationsData = consultationsRes.data || [];
      } catch (e) {
        console.log('API consultations not available');
      }
      
      // Always load from localStorage (this contains the latest updates)
      const userConsultations = JSON.parse(localStorage.getItem('userConsultations') || '[]');
      
      // Merge and deduplicate
      const allConsultations = [...consultationsData, ...userConsultations];
      const uniqueConsultations = allConsultations.filter((consultation, index, self) => 
        index === self.findIndex(c => c.id === consultation.id)
      );
      
      setConsultations(uniqueConsultations);
      
    } catch (error) {
      console.error('Error fetching data:', error);
      // Always fallback to localStorage
      const userConsultations = JSON.parse(localStorage.getItem('userConsultations') || '[]');
      setConsultations(userConsultations);
    } finally {
      setLoading(false);
    }
  };

  const requestConsultation = async () => {
    try {
      await consultationAPI.requestConsultation(selectedSpecialist, selectedPlant);
      alert('Consultation request sent successfully! The specialist will respond soon.');
      
      // Add to local state immediately
      const selectedPlantObj = plants.find(p => p.id == selectedPlant);
      const selectedSpecialistObj = specialists.find(s => s.id == selectedSpecialist);
      
      const newConsultation = {
        id: Date.now(),
        status: 'REQUESTED',
        createdDate: new Date().toISOString(),
        specialist: selectedSpecialistObj,
        plant: selectedPlantObj,
        client: { firstName: user.firstName, lastName: user.lastName }
      };
      
      setConsultations([...consultations, newConsultation]);
      
      // Store in localStorage for specialist dashboard
      const existingConsultations = JSON.parse(localStorage.getItem('pendingConsultations') || '[]');
      existingConsultations.push(newConsultation);
      localStorage.setItem('pendingConsultations', JSON.stringify(existingConsultations));
      
      // Store in user consultations
      const userConsultations = JSON.parse(localStorage.getItem('userConsultations') || '[]');
      userConsultations.push(newConsultation);
      localStorage.setItem('userConsultations', JSON.stringify(userConsultations));
      
      setShowModal(false);
      setSelectedPlant('');
      setSelectedSpecialist('');
      
    } catch (error) {
      console.error('Error requesting consultation:', error);
      alert('Error sending consultation request. Please try again.');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'REQUESTED': '#ffc107',
      'ACCEPTED': '#17a2b8',
      'SCHEDULED': '#28a745',
      'COMPLETED': '#6c757d',
      'CANCELLED': '#dc3545'
    };
    return colors[status] || '#6c757d';
  };



  return (
    <Layout>
      <div className="container" style={{ paddingTop: '30px', paddingBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <div>
            <h1 style={{ color: 'var(--primary-green)', marginBottom: '8px', fontSize: '32px' }}>
              👨‍🌾 Specialist Consultations
            </h1>
            <p style={{ color: '#666', fontSize: '16px' }}>Get expert advice for your plants</p>
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="btn btn-primary"
            disabled={plants.length === 0}
          >
            + Request Consultation
          </button>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : (
          <>
            {/* Available Specialists */}
            <div className="card" style={{ marginBottom: '30px' }}>
              <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px' }}>
                🌟 Available Specialists
              </h2>
              {specialists.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                  {specialists.map(specialist => (
                  <div key={specialist.id} className="card" style={{ margin: '0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                      <div style={{ 
                        width: '60px', 
                        height: '60px', 
                        borderRadius: '50%', 
                        background: 'var(--gradient)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '24px'
                      }}>
                        👨‍🌾
                      </div>
                      <div>
                        <h4 style={{ marginBottom: '4px' }}>{specialist.firstName} {specialist.lastName}</h4>
                        <p style={{ color: '#666', fontSize: '14px', marginBottom: '4px' }}>
                          Plant Care Specialist
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <span style={{ color: '#ffc107' }}>⭐</span>
                          <span style={{ fontSize: '14px', fontWeight: '600' }}>4.8</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: '#666', textAlign: 'center', padding: '20px' }}>No specialists available at the moment.</p>
              )}
            </div>

            {/* My Consultations */}
            <div className="card">
              <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px' }}>
                📋 My Consultations
              </h2>
              {consultations.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {consultations.map(consultation => (
                    <div key={consultation.id} className="card" style={{ margin: '0', padding: '20px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div style={{ flex: 1 }}>
                          <h4 style={{ marginBottom: '8px', color: 'var(--primary-green)' }}>
                            Consultation for {consultation.plant?.name}
                          </h4>
                          <p style={{ color: '#666', marginBottom: '4px' }}>
                            <strong>Specialist:</strong> {consultation.specialist?.firstName} {consultation.specialist?.lastName}
                          </p>
                          <p style={{ color: '#666', marginBottom: '4px' }}>
                            <strong>Plant Species:</strong> {consultation.plant?.species?.name}
                          </p>
                          <p style={{ color: '#666', marginBottom: '8px' }}>
                            <strong>Requested:</strong> {new Date(consultation.createdDate).toLocaleDateString()}
                          </p>
                          {consultation.notes && (
                            <div style={{ 
                              background: consultation.status === 'COMPLETED' ? '#e8f5e8' : '#f8f9fa', 
                              padding: '12px', 
                              borderRadius: '8px',
                              marginTop: '12px',
                              border: consultation.status === 'COMPLETED' ? '1px solid #28a745' : '1px solid #e9ecef'
                            }}>
                              <p style={{ 
                                color: consultation.status === 'COMPLETED' ? '#155724' : '#666', 
                                fontSize: '14px', 
                                marginBottom: '0',
                                fontWeight: consultation.status === 'COMPLETED' ? '600' : 'normal'
                              }}>
                                <strong>{consultation.status === 'COMPLETED' ? '🌿 Specialist Advice:' : 'Notes:'}</strong> {consultation.notes}
                              </p>
                            </div>
                          )}
                        </div>
                        <span style={{
                          padding: '4px 12px',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: '600',
                          background: getStatusColor(consultation.status) + '20',
                          color: getStatusColor(consultation.status)
                        }}>
                          {consultation.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>👨‍🌾</div>
                  <p>No consultations yet. Request your first consultation to get expert advice!</p>
                </div>
              )}
            </div>
          </>
        )}

        {/* Request Consultation Modal */}
        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Request Consultation</h2>
                <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
              </div>
              <div className="form-group">
                <label className="form-label">Select Plant</label>
                <select
                  value={selectedPlant}
                  onChange={(e) => setSelectedPlant(e.target.value)}
                  className="form-control"
                  required
                >
                  <option value="">Choose a plant...</option>
                  {plants.map(plant => (
                    <option key={plant.id} value={plant.id}>
                      {plant.name} ({plant.species?.name})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Select Specialist</label>
                <select
                  value={selectedSpecialist}
                  onChange={(e) => setSelectedSpecialist(e.target.value)}
                  className="form-control"
                  required
                >
                  <option value="">Choose a specialist...</option>
                  {specialists.map(specialist => (
                    <option key={specialist.id} value={specialist.id}>
                      {specialist.firstName} {specialist.lastName} - Plant Care Specialist (⭐ 4.8)
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button 
                  onClick={() => setShowModal(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button 
                  onClick={requestConsultation}
                  className="btn btn-primary"
                  disabled={!selectedPlant || !selectedSpecialist}
                >
                  Request Consultation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Consultations;