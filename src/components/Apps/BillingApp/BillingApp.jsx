import { useState } from "react";
import { 
  FiDollarSign, 
  FiCreditCard, 
  FiFileText,
  FiSearch,
  FiFilter,
  FiDownload,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiMail,
  FiPhone,
  FiCalendar,
  FiTrendingUp,
  FiTrendingDown,
  FiPrinter,
  FiSend,
  FiEye,
  FiMoreVertical
} from "react-icons/fi";
import { 
  MdReceipt, 
  MdPayment, 
  MdWarning,
  MdCheckCircle,
  MdCancel 
} from "react-icons/md";
import "./BillingApp.css";

function BillingApp({ onBack }) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [dateRange, setDateRange] = useState('month');

  // Sample billing data
  const [bills, setBills] = useState([
    {
      id: 'INV-2024-001',
      customer: {
        name: 'Ali Raza',
        email: 'ali.raza@email.com',
        phone: '+92 300 1234567',
        company: 'Tech Solutions Ltd'
      },
      amount: 25000,
      paidAmount: 25000,
      status: 'paid',
      issueDate: '2024-02-01',
      dueDate: '2024-02-15',
      paymentMethod: 'Bank Transfer',
      items: [
        { description: 'Web Development Course', quantity: 1, rate: 20000, amount: 20000 },
        { description: 'Mobile App Design', quantity: 1, rate: 5000, amount: 5000 }
      ],
      notes: 'Full payment received'
    },
    {
      id: 'INV-2024-002',
      customer: {
        name: 'Sara Khan',
        email: 'sara.khan@email.com',
        phone: '+92 321 9876543',
        company: 'Creative Agency'
      },
      amount: 15000,
      paidAmount: 10000,
      status: 'pending',
      issueDate: '2024-02-05',
      dueDate: '2024-02-20',
      paymentMethod: 'Cash',
      items: [
        { description: 'Graphic Design Services', quantity: 2, rate: 5000, amount: 10000 },
        { description: 'Social Media Management', quantity: 1, rate: 5000, amount: 5000 }
      ],
      notes: 'Partial payment received'
    },
    {
      id: 'INV-2024-003',
      customer: {
        name: 'Ahmed Malik',
        email: 'ahmed.malik@email.com',
        phone: '+92 333 5557777',
        company: 'Malik Enterprises'
      },
      amount: 45000,
      paidAmount: 0,
      status: 'overdue',
      issueDate: '2024-01-10',
      dueDate: '2024-01-25',
      paymentMethod: 'Cheque',
      items: [
        { description: 'IT Consultancy', quantity: 10, rate: 3000, amount: 30000 },
        { description: 'Software License', quantity: 1, rate: 15000, amount: 15000 }
      ],
      notes: 'Payment overdue by 20 days'
    },
    {
      id: 'INV-2024-004',
      customer: {
        name: 'Fatima Zaidi',
        email: 'fatima.zaidi@email.com',
        phone: '+92 345 8889999',
        company: 'Zaidi Traders'
      },
      amount: 8500,
      paidAmount: 8500,
      status: 'paid',
      issueDate: '2024-02-10',
      dueDate: '2024-02-24',
      paymentMethod: 'Online Transfer',
      items: [
        { description: 'Website Maintenance', quantity: 1, rate: 8500, amount: 8500 }
      ],
      notes: 'Paid via credit card'
    },
    {
      id: 'INV-2024-005',
      customer: {
        name: 'Bilal Ahmed',
        email: 'bilal.ahmed@email.com',
        phone: '+92 312 4445555',
        company: 'Bilal Associates'
      },
      amount: 32000,
      paidAmount: 16000,
      status: 'pending',
      issueDate: '2024-02-12',
      dueDate: '2024-02-27',
      paymentMethod: 'Bank Transfer',
      items: [
        { description: 'Training Program', quantity: 4, rate: 5000, amount: 20000 },
        { description: 'Course Materials', quantity: 4, rate: 3000, amount: 12000 }
      ],
      notes: '50% advance paid'
    },
    {
      id: 'INV-2024-006',
      customer: {
        name: 'Zainab Ali',
        email: 'zainab.ali@email.com',
        phone: '+92 333 7778888',
        company: 'Zainab Solutions'
      },
      amount: 12500,
      paidAmount: 0,
      status: 'draft',
      issueDate: '2024-02-15',
      dueDate: '2024-03-01',
      paymentMethod: 'Pending',
      items: [
        { description: 'Content Writing', quantity: 5, rate: 1500, amount: 7500 },
        { description: 'SEO Services', quantity: 1, rate: 5000, amount: 5000 }
      ],
      notes: 'Draft - awaiting approval'
    }
  ]);

  // New bill form state
  const [newBill, setNewBill] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    customerCompany: '',
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    items: [{ description: '', quantity: 1, rate: 0, amount: 0 }],
    notes: '',
    paymentMethod: 'Bank Transfer'
  });

  // Payment form state
  const [payment, setPayment] = useState({
    amount: '',
    method: 'Cash',
    reference: '',
    date: new Date().toISOString().split('T')[0]
  });

  // Calculate statistics
  const stats = {
    totalRevenue: bills.reduce((sum, bill) => sum + bill.paidAmount, 0),
    pendingAmount: bills
      .filter(bill => bill.status === 'pending')
      .reduce((sum, bill) => sum + (bill.amount - bill.paidAmount), 0),
    overdueAmount: bills
      .filter(bill => bill.status === 'overdue')
      .reduce((sum, bill) => sum + bill.amount, 0),
    paidInvoices: bills.filter(bill => bill.status === 'paid').length,
    totalInvoices: bills.length,
    overdueInvoices: bills.filter(bill => bill.status === 'overdue').length
  };

  // Filter bills based on search and status
  const filteredBills = bills.filter(bill => {
    const matchesSearch = 
      bill.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    return matchesSearch && bill.status === activeTab;
  });

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'paid': return 'status-paid';
      case 'pending': return 'status-pending';
      case 'overdue': return 'status-overdue';
      case 'draft': return 'status-draft';
      default: return '';
    }
  };

  const handleAddBill = () => {
    // Calculate total amount
    const totalAmount = newBill.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);
    
    const bill = {
      id: `INV-2024-${String(bills.length + 1).padStart(3, '0')}`,
      customer: {
        name: newBill.customerName,
        email: newBill.customerEmail,
        phone: newBill.customerPhone,
        company: newBill.customerCompany
      },
      amount: totalAmount,
      paidAmount: 0,
      status: 'pending',
      issueDate: newBill.issueDate,
      dueDate: newBill.dueDate,
      paymentMethod: newBill.paymentMethod,
      items: newBill.items,
      notes: newBill.notes
    };

    setBills([...bills, bill]);
    setShowAddModal(false);
    // Reset form
    setNewBill({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      customerCompany: '',
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: '',
      items: [{ description: '', quantity: 1, rate: 0, amount: 0 }],
      notes: '',
      paymentMethod: 'Bank Transfer'
    });
  };

  const handlePayment = () => {
    const updatedBills = bills.map(bill => {
      if (bill.id === selectedBill.id) {
        const newPaidAmount = bill.paidAmount + parseFloat(payment.amount);
        return {
          ...bill,
          paidAmount: newPaidAmount,
          status: newPaidAmount >= bill.amount ? 'paid' : 'pending'
        };
      }
      return bill;
    });

    setBills(updatedBills);
    setShowPaymentModal(false);
    setSelectedBill(null);
    setPayment({
      amount: '',
      method: 'Cash',
      reference: '',
      date: new Date().toISOString().split('T')[0]
    });
  };

  const handleDeleteBill = (billId) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      setBills(bills.filter(bill => bill.id !== billId));
    }
  };

  const handleAddItem = () => {
    setNewBill({
      ...newBill,
      items: [...newBill.items, { description: '', quantity: 1, rate: 0, amount: 0 }]
    });
  };

  const handleRemoveItem = (index) => {
    const items = newBill.items.filter((_, i) => i !== index);
    setNewBill({ ...newBill, items });
  };

  const handleItemChange = (index, field, value) => {
    const items = [...newBill.items];
    items[index][field] = value;
    if (field === 'quantity' || field === 'rate') {
      items[index].amount = items[index].quantity * items[index].rate;
    }
    setNewBill({ ...newBill, items });
  };

  const calculateTotal = (items) => {
    return items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);
  };

  return (
    <div className="billing-app">
      <div className="app-header">
        <button className="back-button" onClick={onBack}>
          ← Back to Dashboard
        </button>
        <h1 className="app-title">
          <MdReceipt /> Billing Management System
        </h1>
      </div>

      {/* Statistics Cards */}
      <div className="billing-stats">
        <div className="stat-card">
          <div className="stat-icon revenue">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>Total Revenue</h3>
            <p className="stat-number">₨ {stats.totalRevenue.toLocaleString()}</p>
            <div className="stat-trend">
              <FiTrendingUp className="trend-up" />
              <span>+12.5%</span>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon pending">
            <FiClock />
          </div>
          <div className="stat-content">
            <h3>Pending Amount</h3>
            <p className="stat-number">₨ {stats.pendingAmount.toLocaleString()}</p>
            <span className="stat-label">From {bills.filter(b => b.status === 'pending').length} invoices</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon overdue">
            <MdWarning />
          </div>
          <div className="stat-content">
            <h3>Overdue Amount</h3>
            <p className="stat-number">₨ {stats.overdueAmount.toLocaleString()}</p>
            <span className="stat-label">{stats.overdueInvoices} overdue invoices</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon paid">
            <MdCheckCircle />
          </div>
          <div className="stat-content">
            <h3>Paid Invoices</h3>
            <p className="stat-number">{stats.paidInvoices}</p>
            <span className="stat-label">This month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon invoices">
            <FiFileText />
          </div>
          <div className="stat-content">
            <h3>Total Invoices</h3>
            <p className="stat-number">{stats.totalInvoices}</p>
            <span className="stat-label">{bills.filter(b => b.status === 'draft').length} drafts</span>
          </div>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="actions-bar">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Search invoices by ID, customer..."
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
            onClick={() => setShowAddModal(true)}
          >
            <FiPlus /> New Invoice
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Invoices
          </button>
          <button 
            className={`tab ${activeTab === 'paid' ? 'active' : ''}`}
            onClick={() => setActiveTab('paid')}
          >
            Paid
          </button>
          <button 
            className={`tab ${activeTab === 'pending' ? 'active' : ''}`}
            onClick={() => setActiveTab('pending')}
          >
            Pending
          </button>
          <button 
            className={`tab ${activeTab === 'overdue' ? 'active' : ''}`}
            onClick={() => setActiveTab('overdue')}
          >
            Overdue
          </button>
          <button 
            className={`tab ${activeTab === 'draft' ? 'active' : ''}`}
            onClick={() => setActiveTab('draft')}
          >
            Drafts
          </button>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="summary-item">
            <span className="label">Total Amount</span>
            <span className="value">₨ {filteredBills.reduce((sum, bill) => sum + bill.amount, 0).toLocaleString()}</span>
          </div>
          <div className="summary-item">
            <span className="label">Received</span>
            <span className="value">₨ {filteredBills.reduce((sum, bill) => sum + bill.paidAmount, 0).toLocaleString()}</span>
          </div>
          <div className="summary-item">
            <span className="label">Balance</span>
            <span className="value">₨ {filteredBills.reduce((sum, bill) => sum + (bill.amount - bill.paidAmount), 0).toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Bills Table */}
      <div className="bills-table-container">
        <table className="bills-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Customer</th>
              <th>Issue Date</th>
              <th>Due Date</th>
              <th>Amount</th>
              <th>Paid</th>
              <th>Status</th>
              <th>Payment Method</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBills.map(bill => (
              <tr key={bill.id}>
                <td>
                  <strong>{bill.id}</strong>
                </td>
                <td>
                  <div className="customer-info">
                    <div className="customer-avatar">
                      {bill.customer.name.charAt(0)}
                    </div>
                    <div className="customer-details">
                      <div className="customer-name">{bill.customer.name}</div>
                      <div className="customer-email">{bill.customer.email}</div>
                    </div>
                  </div>
                </td>
                <td>{new Date(bill.issueDate).toLocaleDateString()}</td>
                <td>
                  <span style={{ 
                    color: new Date(bill.dueDate) < new Date() && bill.status !== 'paid' ? '#DC2626' : 'inherit'
                  }}>
                    {new Date(bill.dueDate).toLocaleDateString()}
                  </span>
                </td>
                <td>
                  <strong>₨ {bill.amount.toLocaleString()}</strong>
                </td>
                <td>
                  <div className="payment-indicator">
                    <span>₨ {bill.paidAmount.toLocaleString()}</span>
                    <div className="payment-progress">
                      <div 
                        className="progress-bar" 
                        style={{ width: `${(bill.paidAmount / bill.amount) * 100}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`status-badge ${getStatusBadgeClass(bill.status)}`}>
                    {bill.status.toUpperCase()}
                  </span>
                </td>
                <td>
                  <span style={{ fontSize: '13px', color: 'var(--text-light)' }}>
                    {bill.paymentMethod}
                  </span>
                </td>
                <td>
                  <div className="action-cell">
                    <button className="icon-btn view" title="View">
                      <FiEye />
                    </button>
                    <button className="icon-btn edit" title="Edit">
                      <FiEdit2 />
                    </button>
                    <button 
                      className="icon-btn payment" 
                      title="Record Payment"
                      onClick={() => {
                        setSelectedBill(bill);
                        setShowPaymentModal(true);
                      }}
                    >
                      <FiCreditCard />
                    </button>
                    <button 
                      className="icon-btn delete" 
                      title="Delete"
                      onClick={() => handleDeleteBill(bill.id)}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Invoice Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>
                <FiPlus /> Create New Invoice
              </h2>
              <button className="close-btn" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>Customer Name</label>
                  <input
                    type="text"
                    placeholder="Enter customer name"
                    value={newBill.customerName}
                    onChange={(e) => setNewBill({...newBill, customerName: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Customer Email</label>
                  <input
                    type="email"
                    placeholder="Enter email"
                    value={newBill.customerEmail}
                    onChange={(e) => setNewBill({...newBill, customerEmail: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    placeholder="Enter phone"
                    value={newBill.customerPhone}
                    onChange={(e) => setNewBill({...newBill, customerPhone: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Company (Optional)</label>
                  <input
                    type="text"
                    placeholder="Enter company"
                    value={newBill.customerCompany}
                    onChange={(e) => setNewBill({...newBill, customerCompany: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Issue Date</label>
                  <input
                    type="date"
                    value={newBill.issueDate}
                    onChange={(e) => setNewBill({...newBill, issueDate: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Due Date</label>
                  <input
                    type="date"
                    value={newBill.dueDate}
                    onChange={(e) => setNewBill({...newBill, dueDate: e.target.value})}
                  />
                </div>
              </div>

              <div className="invoice-items">
                <div className="invoice-item-header">
                  <span>Description</span>
                  <span>Qty</span>
                  <span>Rate</span>
                  <span>Amount</span>
                  <span></span>
                </div>
                
                {newBill.items.map((item, index) => (
                  <div key={index} className="invoice-item-row">
                    <input
                      type="text"
                      placeholder="Item description"
                      value={item.description}
                      onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                    />
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(index, 'quantity', parseFloat(e.target.value) || 0)}
                    />
                    <input
                      type="number"
                      min="0"
                      value={item.rate}
                      onChange={(e) => handleItemChange(index, 'rate', parseFloat(e.target.value) || 0)}
                    />
                    <input
                      type="number"
                      value={item.quantity * item.rate}
                      disabled
                    />
                    {newBill.items.length > 1 && (
                      <button 
                        className="remove-item-btn"
                        onClick={() => handleRemoveItem(index)}
                      >
                        <FiXCircle />
                      </button>
                    )}
                  </div>
                ))}

                <button className="add-item-btn" onClick={handleAddItem}>
                  <FiPlus /> Add Item
                </button>
              </div>

              <div className="total-section">
                <div className="total-row">
                  <span>Subtotal:</span>
                  <span>₨ {calculateTotal(newBill.items).toLocaleString()}</span>
                </div>
                <div className="total-row grand-total">
                  <span>Total:</span>
                  <span>₨ {calculateTotal(newBill.items).toLocaleString()}</span>
                </div>
              </div>

              <div className="form-group">
                <label>Payment Method</label>
                <select 
                  value={newBill.paymentMethod}
                  onChange={(e) => setNewBill({...newBill, paymentMethod: e.target.value})}
                >
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Cash">Cash</option>
                  <option value="Cheque">Cheque</option>
                  <option value="Online Transfer">Online Transfer</option>
                  <option value="Credit Card">Credit Card</option>
                </select>
              </div>

              <div className="form-group">
                <label>Notes (Optional)</label>
                <textarea
                  placeholder="Add any notes..."
                  value={newBill.notes}
                  onChange={(e) => setNewBill({...newBill, notes: e.target.value})}
                />
              </div>

              <div className="modal-actions">
                <button className="cancel-btn" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button className="submit-btn" onClick={handleAddBill}>
                  <FiCheckCircle /> Create Invoice
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && selectedBill && (
        <div className="modal-overlay">
          <div className="modal-content payment-modal">
            <div className="modal-header">
              <h2>
                <FiCreditCard /> Record Payment
              </h2>
              <button className="close-btn" onClick={() => setShowPaymentModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <div style={{ color: 'var(--text-light)', fontSize: '14px' }}>Invoice #{selectedBill.id}</div>
                <div style={{ color: 'var(--text-dark)', fontSize: '16px', marginTop: '5px' }}>
                  {selectedBill.customer.name}
                </div>
              </div>

              <div className="payment-amount">
                ₨ {(selectedBill.amount - selectedBill.paidAmount).toLocaleString()}
              </div>
              <div style={{ textAlign: 'center', color: 'var(--text-light)', fontSize: '13px', marginBottom: '20px' }}>
                Remaining Balance
              </div>

              <div className="form-group">
                <label>Payment Amount</label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={payment.amount}
                  onChange={(e) => setPayment({...payment, amount: e.target.value})}
                  max={selectedBill.amount - selectedBill.paidAmount}
                />
              </div>

              <div className="payment-methods">
                <div 
                  className={`payment-method ${payment.method === 'Cash' ? 'selected' : ''}`}
                  onClick={() => setPayment({...payment, method: 'Cash'})}
                >
                  <FiDollarSign />
                  <span>Cash</span>
                </div>
                <div 
                  className={`payment-method ${payment.method === 'Bank Transfer' ? 'selected' : ''}`}
                  onClick={() => setPayment({...payment, method: 'Bank Transfer'})}
                >
                  <FiCreditCard />
                  <span>Bank</span>
                </div>
                <div 
                  className={`payment-method ${payment.method === 'Cheque' ? 'selected' : ''}`}
                  onClick={() => setPayment({...payment, method: 'Cheque'})}
                >
                  <FiFileText />
                  <span>Cheque</span>
                </div>
                <div 
                  className={`payment-method ${payment.method === 'Online' ? 'selected' : ''}`}
                  onClick={() => setPayment({...payment, method: 'Online'})}
                >
                  <FiSend />
                  <span>Online</span>
                </div>
              </div>

              <div className="form-group">
                <label>Reference/Cheque No.</label>
                <input
                  type="text"
                  placeholder="Enter reference number"
                  value={payment.reference}
                  onChange={(e) => setPayment({...payment, reference: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Payment Date</label>
                <input
                  type="date"
                  value={payment.date}
                  onChange={(e) => setPayment({...payment, date: e.target.value})}
                />
              </div>

              <div className="modal-actions">
                <button className="cancel-btn" onClick={() => setShowPaymentModal(false)}>
                  Cancel
                </button>
                <button 
                  className="submit-btn" 
                  onClick={handlePayment}
                  disabled={!payment.amount || parseFloat(payment.amount) <= 0}
                >
                  <FiCheckCircle /> Record Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BillingApp;