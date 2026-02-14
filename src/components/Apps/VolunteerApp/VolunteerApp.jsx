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
  FiUsers
} from "react-icons/fi";
import { MdVolunteerActivism } from "react-icons/md";
import "./VolunteerApp.css";

function VolunteerApp({ onBack }) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedVolunteer, setSelectedVolunteer] = useState(null);

  const volunteers = [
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
  ];

  const filteredVolunteers = volunteers.filter(vol => {
    const matchesSearch = vol.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vol.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vol.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    if (activeTab === 'all') return matchesSearch;
    return matchesSearch && vol.status === activeTab;
  });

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
          ← Back to Dashboard
        </button>
        <h1 className="app-title">
          <MdVolunteerActivism /> Volunteer Registration Management
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="volunteer-stats">
        <div className="stat-card">
          <div className="stat-icon total">
            <FiUsers />
          </div>
          <div className="stat-content">
            <h3>Total Volunteers</h3>
            <p className="stat-number">{stats.total}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon active">
            <FiCheckCircle />
          </div>
          <div className="stat-content">
            <h3>Active</h3>
            <p className="stat-number">{stats.active}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon pending">
            <FiClock />
          </div>
          <div className="stat-content">
            <h3>Pending Approval</h3>
            <p className="stat-number">{stats.pending}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon hours">
            <FiStar />
          </div>
          <div className="stat-content">
            <h3>Total Hours</h3>
            <p className="stat-number">{stats.totalHours}</p>
          </div>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="actions-bar">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Search volunteers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="action-buttons">
          <button className="filter-btn">
            <FiFilter /> Filter
          </button>
          <button className="export-btn">
            <FiDownload /> Export
          </button>
          <button 
            className="add-btn"
            onClick={() => setShowAddForm(true)}
          >
            <FiUserPlus /> Add Volunteer
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Volunteers
        </button>
        <button 
          className={`tab ${activeTab === 'active' ? 'active' : ''}`}
          onClick={() => setActiveTab('active')}
        >
          Active
        </button>
        <button 
          className={`tab ${activeTab === 'pending' ? 'active' : ''}`}
          onClick={() => setActiveTab('pending')}
        >
          Pending
        </button>
        <button 
          className={`tab ${activeTab === 'inactive' ? 'active' : ''}`}
          onClick={() => setActiveTab('inactive')}
        >
          Inactive
        </button>
      </div>

      {/* Volunteers Grid */}
      <div className="volunteers-grid">
        {filteredVolunteers.map(volunteer => (
          <div key={volunteer.id} className="volunteer-card">
            <div className="card-header">
              <div className="volunteer-avatar">
                {volunteer.avatar}
              </div>
              <div className="volunteer-info">
                <h3>{volunteer.name}</h3>
                <span className={`status-badge ${volunteer.status}`}>
                  {volunteer.status}
                </span>
              </div>
              <div className="card-actions">
                <button className="icon-btn edit">
                  <FiEdit2 />
                </button>
                <button className="icon-btn delete">
                  <FiTrash2 />
                </button>
              </div>
            </div>
            
            <div className="card-body">
              <div className="contact-info">
                <p><FiMail /> {volunteer.email}</p>
                <p><FiPhone /> {volunteer.phone}</p>
                <p><FiMapPin /> {volunteer.address}</p>
                <p><FiCalendar /> Registered: {new Date(volunteer.registrationDate).toLocaleDateString()}</p>
              </div>
              
              <div className="skills">
                {volunteer.skills.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
              
              <div className="stats-row">
                <div className="stat">
                  <FiClock />
                  <span>{volunteer.hoursContributed} hours</span>
                </div>
                <div className="stat">
                  <FiAward />
                  <span>{volunteer.eventsAttended} events</span>
                </div>
                <div className="stat">
                  <FiStar />
                  <span>{volunteer.rating} rating</span>
                </div>
              </div>
            </div>
            
            <div className="card-footer">
              <button className="action-btn approve">
                <FiCheckCircle /> Approve
              </button>
              <button className="action-btn reject">
                <FiXCircle /> Reject
              </button>
              <button className="action-btn message">
                <FiMail /> Message
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Volunteer Modal */}
      {showAddForm && (
        <div className="modal">
          <div className="modal-content">
            <h2>Add New Volunteer</h2>
            <form>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Enter full name" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Enter email" />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" placeholder="Enter phone number" />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input type="text" placeholder="Enter address" />
              </div>
              <div className="form-group">
                <label>Skills (comma separated)</label>
                <input type="text" placeholder="e.g., Teaching, Management" />
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowAddForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Add Volunteer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default VolunteerApp;