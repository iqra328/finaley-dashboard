import { useState } from "react";
import { 
  FiUserPlus, 
  FiSearch, 
  FiFilter, 
  FiDownload,
  FiEdit2,
  FiTrash2,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCalendar,
  FiStar,
  FiAward,
  FiUsers,
  FiArrowLeft
} from "react-icons/fi";
import { MdVolunteerActivism } from "react-icons/md";
import "./VolunteerApp.css";

function VolunteerApp({ onBack }) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedVolunteer, setSelectedVolunteer] = useState(null);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', address: '', skills: ''
  });

  // State for volunteers (dynamic, not static)
  const [volunteers, setVolunteers] = useState([
    {
      id: 1,
      name: 'Ali Raza',
      email: 'ali.raza@email.com',
      phone: '+92 300 1234567',
      address: 'Karachi, Pakistan',
      status: 'active',
      registrationDate: '2024-01-15',
      skills: ['Teaching', 'Management', 'First Aid'],
      hoursContributed: 120,
      eventsAttended: 15,
      rating: 4.8,
      avatar: 'AR'
    },
    {
      id: 2,
      name: 'Sara Khan',
      email: 'sara.khan@email.com',
      phone: '+92 321 9876543',
      address: 'Lahore, Pakistan',
      status: 'pending',
      registrationDate: '2024-02-01',
      skills: ['IT Support', 'Content Writing', 'Social Media'],
      hoursContributed: 45,
      eventsAttended: 8,
      rating: 4.5,
      avatar: 'SK'
    },
    {
      id: 3,
      name: 'Ahmed Malik',
      email: 'ahmed.malik@email.com',
      phone: '+92 333 5557777',
      address: 'Islamabad, Pakistan',
      status: 'active',
      registrationDate: '2023-12-10',
      skills: ['Event Planning', 'Fundraising', 'Public Speaking'],
      hoursContributed: 200,
      eventsAttended: 25,
      rating: 5.0,
      avatar: 'AM'
    },
    {
      id: 4,
      name: 'Fatima Zaidi',
      email: 'fatima.zaidi@email.com',
      phone: '+92 345 8889999',
      address: 'Rawalpindi, Pakistan',
      status: 'inactive',
      registrationDate: '2023-11-20',
      skills: ['Healthcare', 'Counseling', 'Child Care'],
      hoursContributed: 80,
      eventsAttended: 12,
      rating: 4.2,
      avatar: 'FZ'
    },
    {
      id: 5,
      name: 'Bilal Ahmed',
      email: 'bilal.ahmed@email.com',
      phone: '+92 312 4445555',
      address: 'Multan, Pakistan',
      status: 'active',
      registrationDate: '2024-01-28',
      skills: ['Driving', 'Logistics', 'Security'],
      hoursContributed: 60,
      eventsAttended: 10,
      rating: 4.6,
      avatar: 'BA'
    },
  ]);

  // Generate new ID
  const getNextId = () => Math.max(...volunteers.map(v => v.id), 0) + 1;

  // Add volunteer
  const handleAddVolunteer = (e) => {
    e.preventDefault(); // Prevent page reload
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill required fields');
      return;
    }
    const newVolunteer = {
      id: getNextId(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address || 'Not provided',
      status: 'pending',
      registrationDate: new Date().toISOString().split('T')[0],
      skills: formData.skills ? formData.skills.split(',').map(s => s.trim()) : [],
      hoursContributed: 0,
      eventsAttended: 0,
      rating: 0,
      avatar: formData.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2)
    };
    setVolunteers([...volunteers, newVolunteer]);
    setShowAddModal(false);
    setFormData({ name: '', email: '', phone: '', address: '', skills: '' });
    alert('Volunteer added successfully!');
  };

  // Edit volunteer
  const handleEditVolunteer = (volunteer) => {
    setSelectedVolunteer(volunteer);
    setFormData({
      name: volunteer.name,
      email: volunteer.email,
      phone: volunteer.phone,
      address: volunteer.address,
      skills: volunteer.skills.join(', ')
    });
    setShowEditModal(true);
  };

  const handleUpdateVolunteer = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill required fields');
      return;
    }
    const updated = volunteers.map(v => 
      v.id === selectedVolunteer.id ? {
        ...v,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address || 'Not provided',
        skills: formData.skills ? formData.skills.split(',').map(s => s.trim()) : [],
        avatar: formData.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2)
      } : v
    );
    setVolunteers(updated);
    setShowEditModal(false);
    setSelectedVolunteer(null);
    setFormData({ name: '', email: '', phone: '', address: '', skills: '' });
    alert('Volunteer updated!');
  };

  // Delete volunteer
  const handleDeleteVolunteer = (id) => {
    if (window.confirm('Are you sure you want to delete this volunteer?')) {
      setVolunteers(volunteers.filter(v => v.id !== id));
      alert('Deleted');
    }
  };

  // Approve/Reject status change
  const handleStatusChange = (id, newStatus) => {
    setVolunteers(volunteers.map(v => 
      v.id === id ? { ...v, status: newStatus } : v
    ));
    alert(`Volunteer ${newStatus === 'active' ? 'approved' : 'rejected'}!`);
  };

  // Filtering
  const filteredVolunteers = volunteers.filter(vol => {
    const matchesSearch = vol.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vol.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vol.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    if (activeTab === 'all') return matchesSearch;
    return matchesSearch && vol.status === activeTab;
  });

  // Stats
  const stats = {
    total: volunteers.length,
    active: volunteers.filter(v => v.status === 'active').length,
    pending: volunteers.filter(v => v.status === 'pending').length,
    inactive: volunteers.filter(v => v.status === 'inactive').length,
    totalHours: volunteers.reduce((sum, v) => sum + v.hoursContributed, 0)
  };

  return (
    <div className="app-container volunteer-app">
      <div className="app-header">
        <button className="back-button" onClick={onBack}>
          <FiArrowLeft /> Back to Dashboard
        </button>
        <h1 className="app-title">
          <MdVolunteerActivism /> Volunteer Registration Management
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="volunteer-stats">
        <div className="stat-card">
          <div className="stat-icon total"><FiUsers /></div>
          <div className="stat-content"><h3>Total Volunteers</h3><p className="stat-number">{stats.total}</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon active"><FiCheckCircle /></div>
          <div className="stat-content"><h3>Active</h3><p className="stat-number">{stats.active}</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon pending"><FiClock /></div>
          <div className="stat-content"><h3>Pending</h3><p className="stat-number">{stats.pending}</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon hours"><FiStar /></div>
          <div className="stat-content"><h3>Total Hours</h3><p className="stat-number">{stats.totalHours}</p></div>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="actions-bar">
        <div className="search-box">
          <FiSearch />
          <input type="text" placeholder="Search volunteers..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <div className="action-buttons">
          <button className="filter-btn"><FiFilter /> Filter</button>
          <button className="export-btn"><FiDownload /> Export</button>
          <button className="add-btn" onClick={() => setShowAddModal(true)}><FiUserPlus /> Add Volunteer</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {['all','active','pending','inactive'].map(tab => (
          <button key={tab} className={`tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
            {tab === 'all' ? 'All Volunteers' : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Volunteers Grid */}
      <div className="volunteers-grid">
        {filteredVolunteers.map(vol => (
          <div key={vol.id} className="volunteer-card">
            <div className="card-header">
              <div className="volunteer-avatar">{vol.avatar}</div>
              <div className="volunteer-info"><h3>{vol.name}</h3><span className={`status-badge ${vol.status}`}>{vol.status}</span></div>
              <div className="card-actions">
                <button className="icon-btn edit" onClick={() => handleEditVolunteer(vol)}><FiEdit2 /></button>
                <button className="icon-btn delete" onClick={() => handleDeleteVolunteer(vol.id)}><FiTrash2 /></button>
              </div>
            </div>
            <div className="card-body">
              <div className="contact-info">
                <p><FiMail /> {vol.email}</p>
                <p><FiPhone /> {vol.phone}</p>
                <p><FiMapPin /> {vol.address}</p>
                <p><FiCalendar /> Registered: {new Date(vol.registrationDate).toLocaleDateString()}</p>
              </div>
              <div className="skills">{vol.skills.map((skill, idx) => <span key={idx} className="skill-tag">{skill}</span>)}</div>
              <div className="stats-row">
                <div className="stat"><FiClock /> {vol.hoursContributed} hours</div>
                <div className="stat"><FiAward /> {vol.eventsAttended} events</div>
                <div className="stat"><FiStar /> {vol.rating} rating</div>
              </div>
            </div>
            <div className="card-footer">
              {vol.status !== 'active' && (
                <button className="action-btn approve" onClick={() => handleStatusChange(vol.id, 'active')}><FiCheckCircle /> Approve</button>
              )}
              {vol.status !== 'inactive' && (
                <button className="action-btn reject" onClick={() => handleStatusChange(vol.id, 'inactive')}><FiXCircle /> Reject</button>
              )}
              <button className="action-btn message"><FiMail /> Message</button>
            </div>
          </div>
        ))}
        {filteredVolunteers.length === 0 && <div className="no-data">No volunteers found</div>}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h2><FiUserPlus /> Add Volunteer</h2><button className="close-btn" onClick={() => setShowAddModal(false)}>×</button></div>
            <form onSubmit={handleAddVolunteer}>
              <div className="modal-body">
                <div className="form-group"><label>Full Name *</label><input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required /></div>
                <div className="form-group"><label>Email *</label><input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required /></div>
                <div className="form-group"><label>Phone *</label><input type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} required /></div>
                <div className="form-group"><label>Address</label><input type="text" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} /></div>
                <div className="form-group"><label>Skills (comma separated)</label><input type="text" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} placeholder="e.g., Teaching, Management" /></div>
              </div>
              <div className="modal-footer"><button type="button" className="btn-cancel" onClick={() => setShowAddModal(false)}>Cancel</button><button type="submit" className="btn-submit">Add Volunteer</button></div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedVolunteer && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h2><FiEdit2 /> Edit Volunteer</h2><button className="close-btn" onClick={() => setShowEditModal(false)}>×</button></div>
            <form onSubmit={handleUpdateVolunteer}>
              <div className="modal-body">
                <div className="form-group"><label>Full Name *</label><input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required /></div>
                <div className="form-group"><label>Email *</label><input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required /></div>
                <div className="form-group"><label>Phone *</label><input type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} required /></div>
                <div className="form-group"><label>Address</label><input type="text" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} /></div>
                <div className="form-group"><label>Skills (comma separated)</label><input type="text" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} /></div>
              </div>
              <div className="modal-footer"><button type="button" className="btn-cancel" onClick={() => setShowEditModal(false)}>Cancel</button><button type="submit" className="btn-submit">Update Volunteer</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default VolunteerApp;