import { useState, useEffect } from "react";
import Sidebar from "../Sidebar/Sidebar";
import VolunteerApp from "../Apps/VolunteerApp/VolunteerApp";
import BillingApp from "../Apps/BillingApp/BillingApp";
import InventoryApp from "../Apps/InventoryApp/InventoryApp";
import { 
  FiUsers, 
  FiDollarSign, 
  FiPackage,
  FiTrendingUp,
  FiTrendingDown,
  FiClock,
  FiCalendar,
  FiBell,
  FiChevronDown,
  FiUserPlus,
  FiCreditCard,
  FiSearch,
  FiCheckCircle,
  FiAlertCircle,
  FiArrowRight,
  FiX,
  FiCheck,
  FiTrash2,
  FiSettings
} from "react-icons/fi";
import { 
  MdVolunteerActivism, 
  MdReceipt, 
  MdInventory,
  MdWarning,
  MdCheckCircle,
  MdDoneAll
} from "react-icons/md";
import "./Dashboard.css";

function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeApp, setActiveApp] = useState('overview');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);   // ✅ added for settings modal
  
  // ✅ Logout function
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      sessionStorage.clear();
      window.location.href = '/login';
    }
  };
  
  // Notifications data (sample)
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Volunteer', message: 'Ali Raza registered as a volunteer', time: '2 minutes ago', read: false, link: 'volunteer' },
    { id: 2, title: 'Payment Received', message: 'Sara Khan paid ₨ 5,000', time: '15 minutes ago', read: false, link: 'billing' },
    { id: 3, title: 'Low Stock Alert', message: 'Laptops only 2 left in stock', time: '25 minutes ago', read: false, link: 'inventory' },
    { id: 4, title: 'Volunteer Training', message: 'Fatima Zaidi completed training', time: '1 hour ago', read: true, link: 'volunteer' },
  ]);
  
  const unreadCount = notifications.filter(n => !n.read).length;

  // Mark single notification as read
  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Clear all notifications
  const clearAllNotifications = () => {
    setNotifications([]);
  };

  // Handle notification click – mark read and optionally switch app (optional)
  const handleNotificationClick = (notification) => {
    markAsRead(notification.id);
    if (notification.link) {
      setActiveApp(notification.link);
      setShowNotifications(false);
    }
  };

  const [stats, setStats] = useState({
    volunteer: {
      total: 345,
      active: 280,
      pending: 45,
      newToday: 12,
      trend: '+15%'
    },
    billing: {
      totalRevenue: '₨ 2.4M',
      pendingPayments: '₨ 345K',
      completedTransactions: 1234,
      dueToday: 23,
      trend: '+8%'
    },
    inventory: {
      totalProducts: 567,
      inStock: 423,
      lowStock: 89,
      outOfStock: 55,
      trend: '-3%'
    }
  });

  // Real-time updates simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    const interval = setInterval(() => {
      setStats(prev => ({
        volunteer: {
          ...prev.volunteer,
          active: prev.volunteer.active + Math.floor(Math.random() * 3) - 1,
          pending: prev.volunteer.pending + Math.floor(Math.random() * 2)
        },
        billing: {
          ...prev.billing,
          totalRevenue: `₨ ${(parseInt(prev.billing.totalRevenue.replace(/[₨\sM]/g, '')) + Math.random() * 0.1).toFixed(1)}M`,
          pendingPayments: `₨ ${(parseInt(prev.billing.pendingPayments.replace(/[₨\sK]/g, '')) + Math.floor(Math.random() * 10) - 5)}K`
        },
        inventory: prev.inventory
      }));
    }, 5000);

    return () => {
      clearInterval(timer);
      clearInterval(interval);
    };
  }, []);

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit' 
    });
  };

  const recentActivities = [
    { 
      id: 1, 
      app: 'volunteer', 
      user: 'Ali Raza', 
      action: 'Registered as Volunteer', 
      time: '2 minutes ago',
      icon: <MdVolunteerActivism />,
      color: '#66B032'
    },
    { 
      id: 2, 
      app: 'billing', 
      user: 'Sara Khan', 
      action: 'Payment Received - ₨ 5,000', 
      time: '15 minutes ago',
      icon: <MdReceipt />,
      color: '#0057A8'
    },
    { 
      id: 3, 
      app: 'inventory', 
      user: 'Ahmed Malik', 
      action: 'Low Stock Alert - Laptops', 
      time: '25 minutes ago',
      icon: <MdInventory />,
      color: '#FF6B35'
    },
    { 
      id: 4, 
      app: 'volunteer', 
      user: 'Fatima Zaidi', 
      action: 'Completed Training', 
      time: '45 minutes ago',
      icon: <MdVolunteerActivism />,
      color: '#66B032'
    },
    { 
      id: 5, 
      app: 'billing', 
      user: 'Bilal Ahmed', 
      action: 'Invoice #INV-2024-001 Created', 
      time: '1 hour ago',
      icon: <MdReceipt />,
      color: '#0057A8'
    },
    { 
      id: 6, 
      app: 'inventory', 
      user: 'System', 
      action: 'New Stock Arrived - 50 Items', 
      time: '2 hours ago',
      icon: <MdInventory />,
      color: '#FF6B35'
    },
  ];

  const alerts = [
    { id: 1, type: 'warning', message: '15 volunteers pending approval', app: 'volunteer' },
    { id: 2, type: 'danger', message: '23 bills overdue payment', app: 'billing' },
    { id: 3, type: 'warning', message: '89 products low in stock', app: 'inventory' },
    { id: 4, type: 'info', message: '55 products out of stock', app: 'inventory' },
  ];

  const renderApp = () => {
    switch(activeApp) {
      case 'volunteer':
        return <VolunteerApp onBack={() => setActiveApp('overview')} />;
      case 'billing':
        return <BillingApp onBack={() => setActiveApp('overview')} />;
      case 'inventory':
        return <InventoryApp onBack={() => setActiveApp('overview')} />;
      default:
        return (
          <div className="dashboard-main">
            {/* Header */}
            <div className="dashboard-header">
              <div className="header-left">
                <h2>Saylani Mass IT Dashboard</h2>
                <p>
                  <FiCalendar /> {formatDate(currentTime)} | <FiClock /> {formatTime(currentTime)}
                </p>
              </div>
              <div className="header-right">
                {/* Notification Bell with Dropdown */}
                <div className="notification-bell" onClick={() => setShowNotifications(!showNotifications)}>
                  <FiBell size={22} />
                  {unreadCount > 0 && (
                    <span className="notification-badge">{unreadCount}</span>
                  )}
                </div>
                
                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div style={{
                    position: 'absolute',
                    top: '60px',
                    right: '20px',
                    width: '320px',
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                    zIndex: 1000,
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      padding: '12px 16px',
                      borderBottom: '1px solid #e2e8f0',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontWeight: 'bold'
                    }}>
                      <span>Notifications</span>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={markAllAsRead} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#66B032' }} title="Mark all read">
                          <MdDoneAll size={18} />
                        </button>
                        <button onClick={clearAllNotifications} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#DC2626' }} title="Clear all">
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                      {notifications.length === 0 ? (
                        <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
                          No notifications
                        </div>
                      ) : (
                        notifications.map(notif => (
                          <div
                            key={notif.id}
                            onClick={() => handleNotificationClick(notif)}
                            style={{
                              padding: '12px 16px',
                              borderBottom: '1px solid #e2e8f0',
                              cursor: 'pointer',
                              background: notif.read ? 'white' : '#f0fdf4',
                              transition: 'background 0.2s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = '#f1f5f9'}
                            onMouseLeave={(e) => e.currentTarget.style.background = notif.read ? 'white' : '#f0fdf4'}
                          >
                            <div style={{ fontWeight: '600', marginBottom: '4px' }}>{notif.title}</div>
                            <div style={{ fontSize: '13px', color: '#475569', marginBottom: '4px' }}>{notif.message}</div>
                            <div style={{ fontSize: '11px', color: '#94a3b8' }}>{notif.time}</div>
                            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                              {!notif.read && (
                                <button
                                  onClick={(e) => { e.stopPropagation(); markAsRead(notif.id); }}
                                  style={{ background: '#e2e8f0', border: 'none', borderRadius: '20px', padding: '2px 8px', fontSize: '11px', cursor: 'pointer' }}
                                >
                                  <FiCheck size={12} style={{ marginRight: '2px' }} /> Mark read
                                </button>
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                <div className="profile-menu">
                  <div className="profile-avatar">A</div>
                  <div className="profile-info">
                    <div className="profile-name">Admin User</div>
                    <div className="profile-role">Super Admin</div>
                  </div>
                  <FiChevronDown />
                </div>
              </div>
            </div>

            {/* Alerts Section */}
            {alerts.length > 0 && (
              <div className="alerts-section">
                {alerts.map(alert => (
                  <div key={alert.id} className={`alert-card alert-${alert.type}`}>
                    {alert.type === 'warning' && <FiAlertCircle />}
                    {alert.type === 'danger' && <FiAlertCircle />}
                    {alert.type === 'info' && <FiCheckCircle />}
                    <span>{alert.message}</span>
                    <button className="alert-action" onClick={() => setActiveApp(alert.app)}>View</button>
                  </div>
                ))}
              </div>
            )}

            {/* App Cards */}
            <div className="apps-grid">
              {/* Volunteer App Card */}
              <div 
                className="app-card"
                onClick={() => setActiveApp('volunteer')}
              >
                <div className="app-card-header" style={{ background: 'linear-gradient(135deg, #66B032, #4CAF50)' }}>
                  <MdVolunteerActivism className="app-icon" />
                  <h3>Volunteer Registration</h3>
                </div>
                <div className="app-card-body">
                  <div className="app-stats">
                    <div className="stat-item">
                      <span className="stat-label">Total Volunteers</span>
                      <span className="stat-value">{stats.volunteer.total}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Active Today</span>
                      <span className="stat-value">{stats.volunteer.active}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Pending Approval</span>
                      <span className="stat-value pending">{stats.volunteer.pending}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">New Today</span>
                      <span className="stat-value success">{stats.volunteer.newToday}</span>
                    </div>
                  </div>
                  <div className="trend-indicator">
                    <FiTrendingUp className="trend-up" />
                    <span>{stats.volunteer.trend} from last week</span>
                  </div>
                </div>
                <div className="app-card-footer">
                  <button className="app-action-btn">
                    Manage Volunteers <FiArrowRight />
                  </button>
                </div>
              </div>

              {/* Billing App Card */}
              <div 
                className="app-card"
                onClick={() => setActiveApp('billing')}
              >
                <div className="app-card-header" style={{ background: 'linear-gradient(135deg, #0057A8, #003D7A)' }}>
                  <MdReceipt className="app-icon" />
                  <h3>Billing Issues</h3>
                </div>
                <div className="app-card-body">
                  <div className="app-stats">
                    <div className="stat-item">
                      <span className="stat-label">Total Revenue</span>
                      <span className="stat-value">{stats.billing.totalRevenue}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Pending</span>
                      <span className="stat-value pending">{stats.billing.pendingPayments}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Transactions</span>
                      <span className="stat-value">{stats.billing.completedTransactions}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Due Today</span>
                      <span className="stat-value warning">{stats.billing.dueToday}</span>
                    </div>
                  </div>
                  <div className="trend-indicator">
                    <FiTrendingUp className="trend-up" />
                    <span>{stats.billing.trend} revenue growth</span>
                  </div>
                </div>
                <div className="app-card-footer">
                  <button className="app-action-btn">
                    Manage Billing <FiArrowRight />
                  </button>
                </div>
              </div>

              {/* Inventory App Card */}
              <div 
                className="app-card"
                onClick={() => setActiveApp('inventory')}
              >
                <div className="app-card-header" style={{ background: 'linear-gradient(135deg, #66B032, #0057A8)' }}>
                  <MdInventory className="app-icon" />
                  <h3>Found & Not Found</h3>
                </div>
                <div className="app-card-body">
                  <div className="app-stats">
                    <div className="stat-item">
                      <span className="stat-label">Total Products</span>
                      <span className="stat-value">{stats.inventory.totalProducts}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">In Stock</span>
                      <span className="stat-value success">{stats.inventory.inStock}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Low Stock</span>
                      <span className="stat-value warning">{stats.inventory.lowStock}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Out of Stock</span>
                      <span className="stat-value danger">{stats.inventory.outOfStock}</span>
                    </div>
                  </div>
                  <div className="trend-indicator">
                    <FiTrendingDown className="trend-down" />
                    <span>{stats.inventory.trend} stock decrease</span>
                  </div>
                </div>
                <div className="app-card-footer">
                  <button className="app-action-btn">
                    Manage Inventory <FiArrowRight />
                  </button>
                </div>
              </div>
            </div>

            {/* Recent Activities & Quick Actions */}
            <div className="dashboard-bottom">
              <div className="recent-activities">
                <h3>Recent Activities</h3>
                <div className="activities-list">
                  {recentActivities.map(activity => (
                    <div key={activity.id} className="activity-item">
                      <div className="activity-icon" style={{ background: `${activity.color}20`, color: activity.color }}>
                        {activity.icon}
                      </div>
                      <div className="activity-details">
                        <div className="activity-title">
                          <strong>{activity.user}</strong> {activity.action}
                        </div>
                        <div className="activity-time">
                          <FiClock size={12} /> {activity.time}
                        </div>
                      </div>
                      <span className={`activity-badge ${activity.app}`}>
                        {activity.app}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="quick-stats">
                <h3>Quick Overview</h3>
                <div className="stats-summary">
                  <div className="summary-card">
                    <div className="summary-icon volunteer">
                      <MdVolunteerActivism />
                    </div>
                    <div className="summary-info">
                      <span className="summary-label">Volunteers</span>
                      <span className="summary-value">{stats.volunteer.active}</span>
                    </div>
                  </div>
                  <div className="summary-card">
                    <div className="summary-icon billing">
                      <MdReceipt />
                    </div>
                    <div className="summary-info">
                      <span className="summary-label">Pending Bills</span>
                      <span className="summary-value">{stats.billing.dueToday}</span>
                    </div>
                  </div>
                  <div className="summary-card">
                    <div className="summary-icon inventory">
                      <MdInventory />
                    </div>
                    <div className="summary-info">
                      <span className="summary-label">Low Stock</span>
                      <span className="summary-value">{stats.inventory.lowStock}</span>
                    </div>
                  </div>
                  <div className="summary-card">
                    <div className="summary-icon alert">
                      <MdWarning />
                    </div>
                    <div className="summary-info">
                      <span className="summary-label">Out of Stock</span>
                      <span className="summary-value">{stats.inventory.outOfStock}</span>
                    </div>
                  </div>
                </div>

                <div className="quick-actions">
                  <h4>Quick Actions</h4>
                  <div className="action-buttons">
                    <button className="quick-action-btn" onClick={() => setActiveApp('volunteer')}>
                      <FiUserPlus /> New Volunteer
                    </button>
                    <button className="quick-action-btn" onClick={() => setActiveApp('billing')}>
                      <FiCreditCard /> Create Invoice
                    </button>
                    <button className="quick-action-btn" onClick={() => setActiveApp('inventory')}>
                      <FiSearch /> Check Stock
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="dashboard-container">
      {/* ✅ Sidebar now receives settings and logout props */}
      <Sidebar 
        activeApp={activeApp} 
        setActiveApp={setActiveApp}
        onSettingsClick={() => setShowSettings(true)}
        onLogout={handleLogout}
      />
      {renderApp()}
      
      {/* ✅ Settings Modal (added only if showSettings is true) */}
      {showSettings && (
        <div className="modal-overlay" onClick={() => setShowSettings(false)}>
          <div className="modal-content settings-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2><FiSettings /> Settings</h2>
              <button className="close-btn" onClick={() => setShowSettings(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="settings-section">
                <h3>Profile</h3>
                <div className="form-group"><label>Name</label><input type="text" defaultValue="Admin User" /></div>
                <div className="form-group"><label>Email</label><input type="email" defaultValue="admin@saylani.com" /></div>
              </div>
              <div className="settings-section">
                <h3>Preferences</h3>
                <div className="preference-item">
                  <span>Dark Mode</span>
                  <label className="switch">
                    <input type="checkbox" />
                    <span className="slider round"></span>
                  </label>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="save-btn" onClick={() => setShowSettings(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;