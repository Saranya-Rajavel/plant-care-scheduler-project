import React, { useState, useEffect } from 'react';
import { consultationAPI } from '../services/api';
import Layout from './Layout';
import '../styles/global.css';

const SpecialistDashboard = () => {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pending');
  const [showAdviceModal, setShowAdviceModal] = useState(false);
  const [selectedConsultation, setSelectedConsultation] = useState(null);
  const [advice, setAdvice] = useState('');

  useEffect(() => {
    fetchConsultations();
  }, []);

  const fetchConsultations = async () => {
    try {
      setLoading(true);
      const response = await consultationAPI.getSpecialistConsultations();
      let consultationsData = response.data || [];
      
      // Add consultations from localStorage
      const pendingConsultations = JSON.parse(localStorage.getItem('pendingConsultations') || '[]');
      const acceptedConsultations = JSON.parse(localStorage.getItem('acceptedConsultations') || '[]');
      consultationsData = [...consultationsData, ...pendingConsultations, ...acceptedConsultations];
      
      setConsultations(consultationsData);
    } catch (error) {
      console.error('Error fetching consultations:', error);
      // Fallback to localStorage data
      const pendingConsultations = JSON.parse(localStorage.getItem('pendingConsultations') || '[]');
      const acceptedConsultations = JSON.parse(localStorage.getItem('acceptedConsultations') || '[]');
      setConsultations([...pendingConsultations, ...acceptedConsultations]);
    } finally {
      setLoading(false);
    }
  };

  const acceptConsultation = async (id) => {
    try {
      await consultationAPI.acceptConsultation(id);
      fetchConsultations();
    } catch (error) {
      console.error('Error accepting consultation:', error);
      // Handle localStorage consultations
      const pendingConsultations = JSON.parse(localStorage.getItem('pendingConsultations') || '[]');
      const acceptedConsultations = JSON.parse(localStorage.getItem('acceptedConsultations') || '[]');
      
      const consultationToAccept = pendingConsultations.find(c => c.id === id);
      if (consultationToAccept) {
        consultationToAccept.status = 'ACCEPTED';
        consultationToAccept.notes = 'Consultation accepted. Specialist will provide recommendations.';
        
        // Move from pending to accepted
        const updatedPending = pendingConsultations.filter(c => c.id !== id);
        acceptedConsultations.push(consultationToAccept);
        
        localStorage.setItem('pendingConsultations', JSON.stringify(updatedPending));
        localStorage.setItem('acceptedConsultations', JSON.stringify(acceptedConsultations));
        
        fetchConsultations();
      }
    }
  };
  
  const provideAdvice = (consultation) => {
    setSelectedConsultation(consultation);
    setAdvice('');
    setShowAdviceModal(true);
  };
  
  const submitAdvice = () => {
    if (!advice.trim()) return;
    
    const acceptedConsultations = JSON.parse(localStorage.getItem('acceptedConsultations') || '[]');
    const updatedConsultations = acceptedConsultations.map(c => 
      c.id === selectedConsultation.id 
        ? { ...c, notes: advice, status: 'COMPLETED' }
        : c
    );
    
    localStorage.setItem('acceptedConsultations', JSON.stringify(updatedConsultations));
    
    // Update user's consultations
    const userConsultations = JSON.parse(localStorage.getItem('userConsultations') || '[]');
    const updatedUserConsultations = userConsultations.map(c => 
      c.id === selectedConsultation.id 
        ? { ...c, notes: advice, status: 'COMPLETED' }
        : c
    );
    localStorage.setItem('userConsultations', JSON.stringify(updatedUserConsultations));
    
    setShowAdviceModal(false);
    fetchConsultations();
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

  const filterConsultations = (status) => {
    if (status === 'pending') return consultations.filter(c => c.status === 'REQUESTED');
    if (status === 'active') return consultations.filter(c => ['ACCEPTED', 'SCHEDULED'].includes(c.status));
    if (status === 'completed') return consultations.filter(c => c.status === 'COMPLETED');
    return consultations;
  };

  const ConsultationCard = ({ consultation, showActions = false }) => (
    <div className="card" style={{ margin: '0', marginBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{ 
              width: '50px', 
              height: '50px', 
              borderRadius: '50%', 
              background: 'var(--gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px'
            }}>
              🌱
            </div>
            <div>
              <h4 style={{ marginBottom: '4px', color: 'var(--primary-green)' }}>
                {consultation.plant?.name}
              </h4>
              <p style={{ color: '#666', fontSize: '14px', marginBottom: '0' }}>
                {consultation.plant?.species?.name}
              </p>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '12px' }}>
            <div>
              <p style={{ color: '#666', marginBottom: '4px', fontSize: '14px' }}>
                <strong>Client:</strong> {consultation.client?.firstName} {consultation.client?.lastName}
              </p>
              <p style={{ color: '#666', marginBottom: '4px', fontSize: '14px' }}>
                <strong>Plant Health:</strong> 
                <span style={{ 
                  marginLeft: '8px',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  background: consultation.plant?.healthStatus === 'HEALTHY' ? '#d4edda' : 
                            consultation.plant?.healthStatus === 'NEEDS_ATTENTION' ? '#fff3cd' : '#f8d7da',
                  color: consultation.plant?.healthStatus === 'HEALTHY' ? '#155724' : 
                        consultation.plant?.healthStatus === 'NEEDS_ATTENTION' ? '#856404' : '#721c24'
                }}>
                  {consultation.plant?.healthStatus?.replace('_', ' ')}
                </span>
              </p>
            </div>
            <div>
              <p style={{ color: '#666', marginBottom: '4px', fontSize: '14px' }}>
                <strong>Location:</strong> {consultation.plant?.location || 'Not specified'}
              </p>
              <p style={{ color: '#666', marginBottom: '4px', fontSize: '14px' }}>
                <strong>Requested:</strong> {new Date(consultation.createdDate).toLocaleDateString()}
              </p>
            </div>
          </div>
          
          {consultation.plant?.notes && (
            <div style={{ background: '#f8f9fa', padding: '12px', borderRadius: '8px', marginBottom: '12px' }}>
              <p style={{ fontSize: '14px', marginBottom: '0', color: '#666' }}>
                <strong>Plant Notes:</strong> {consultation.plant.notes}
              </p>
            </div>
          )}
          
          {consultation.notes && (
            <div style={{ background: '#e8f5e8', padding: '12px', borderRadius: '8px' }}>
              <p style={{ fontSize: '14px', marginBottom: '0', color: '#666' }}>
                <strong>Consultation Notes:</strong> {consultation.notes}
              </p>
            </div>
          )}
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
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
          
          {showActions && consultation.status === 'REQUESTED' && (
            <button 
              onClick={() => acceptConsultation(consultation.id)}
              className="btn btn-primary"
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              Accept
            </button>
          )}
          
          {consultation.status === 'ACCEPTED' && (
            <button 
              onClick={() => provideAdvice(consultation)}
              className="btn btn-success"
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              Provide Advice
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="container" style={{ paddingTop: '30px', paddingBottom: '30px' }}>
        <div style={{ marginBottom: '30px' }}>
          <h1 style={{ color: 'var(--primary-green)', marginBottom: '8px', fontSize: '32px' }}>
            👨🌾 Specialist Console
          </h1>
          <p style={{ color: '#666', fontSize: '16px' }}>Manage client consultations and provide expert plant care advice</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid" style={{ marginBottom: '30px' }}>
          <div className="stat-card">
            <div className="stat-number">{filterConsultations('pending').length}</div>
            <div className="stat-label">⏳ Pending Requests</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{filterConsultations('active').length}</div>
            <div className="stat-label">🔄 Active Consultations</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{filterConsultations('completed').length}</div>
            <div className="stat-label">✅ Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{consultations.length}</div>
            <div className="stat-label">📊 Total Consultations</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div style={{ marginBottom: '30px' }}>
          <div style={{ display: 'flex', gap: '4px', background: '#f8f9fa', padding: '4px', borderRadius: '8px', width: 'fit-content' }}>
            <button
              onClick={() => setActiveTab('pending')}
              className={`btn ${activeTab === 'pending' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '8px 16px', fontSize: '14px' }}
            >
              ⏳ Pending ({filterConsultations('pending').length})
            </button>
            <button
              onClick={() => setActiveTab('active')}
              className={`btn ${activeTab === 'active' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '8px 16px', fontSize: '14px' }}
            >
              🔄 Active ({filterConsultations('active').length})
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`btn ${activeTab === 'completed' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '8px 16px', fontSize: '14px' }}
            >
              ✅ Completed ({filterConsultations('completed').length})
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="card">
            <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {activeTab === 'pending' && '⏳ Pending Consultation Requests'}
              {activeTab === 'active' && '🔄 Active Consultations'}
              {activeTab === 'completed' && '✅ Completed Consultations'}
            </h2>
            
            {filterConsultations(activeTab).length > 0 ? (
              <div>
                {filterConsultations(activeTab).map(consultation => (
                  <ConsultationCard 
                    key={consultation.id} 
                    consultation={consultation} 
                    showActions={activeTab === 'pending'}
                  />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '60px', color: '#666' }}>
                <div style={{ fontSize: '64px', marginBottom: '20px' }}>
                  {activeTab === 'pending' && '⏳'}
                  {activeTab === 'active' && '🔄'}
                  {activeTab === 'completed' && '✅'}
                </div>
                <h3 style={{ marginBottom: '12px' }}>
                  No {activeTab} consultations
                </h3>
                <p>
                  {activeTab === 'pending' && 'New consultation requests will appear here.'}
                  {activeTab === 'active' && 'Accepted consultations will be shown here.'}
                  {activeTab === 'completed' && 'Completed consultations will be listed here.'}
                </p>
              </div>
            )}
          </div>
        )}
        
        {/* Advice Modal */}
        {showAdviceModal && selectedConsultation && (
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
                <h3 style={{ color: 'var(--primary-green)', margin: 0 }}>Provide Plant Care Advice</h3>
                <button 
                  onClick={() => setShowAdviceModal(false)}
                  style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}
                >
                  ×
                </button>
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <p><strong>Plant:</strong> {selectedConsultation.plant?.name}</p>
                <p><strong>Client:</strong> {selectedConsultation.client?.firstName} {selectedConsultation.client?.lastName}</p>
                <p><strong>Issue:</strong> {selectedConsultation.plant?.notes}</p>
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Your Professional Advice:</label>
                <textarea
                  value={advice}
                  onChange={(e) => setAdvice(e.target.value)}
                  placeholder="Provide detailed care instructions and recommendations..."
                  style={{
                    width: '100%',
                    minHeight: '120px',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '14px',
                    resize: 'vertical'
                  }}
                />
              </div>
              
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button 
                  onClick={() => setShowAdviceModal(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button 
                  onClick={submitAdvice}
                  className="btn btn-primary"
                  disabled={!advice.trim()}
                >
                  Submit Advice
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default SpecialistDashboard;