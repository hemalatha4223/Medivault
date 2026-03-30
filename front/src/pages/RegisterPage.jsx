import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { MdLocalHospital } from 'react-icons/md';

const RegisterPage = () => {
  const [role, setRole] = useState('patient');
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phone: '',
    specialization: '', licenseNumber: '', department: ''
  });
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await register({ ...formData, role });
      toast.success('Registration successful!');
      navigate(`/${user.role}/dashboard`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page" style={{ padding: '40px 24px' }}>
      <div className="auth-card glass-panel" style={{ maxWidth: '600px' }}>
        <div className="auth-header">
          <div className="sidebar-logo justify-center mb-4">
            <div className="sidebar-logo-icon" style={{ background: 'var(--accent-green)' }}>
              <MdLocalHospital size={24} color="#fff" />
            </div>
            <div>
              <div className="sidebar-logo-title">MediVault</div>
            </div>
          </div>
          <h2>Create Account</h2>
          <p>Register for a new account</p>
        </div>

        <div className="role-selector">
          {['patient', 'doctor', 'diagnostic'].map((r) => (
            <button
              key={r}
              className={`role-btn ${role === r ? 'active' : ''}`}
              onClick={() => setRole(r)}
            >
              {r}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="dashboard-grid" style={{ gap: '16px', gridTemplateColumns: '1fr 1fr' }}>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Full Name</label>
              <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" />
            </div>
            
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john@example.com" />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" required value={formData.password} onChange={handleChange} placeholder="Min 6 characters" />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="1234567890" />
            </div>

            {/* Doctor specific fields */}
            {role === 'doctor' && (
              <>
                <div className="form-group">
                  <label>Specialization</label>
                  <input type="text" name="specialization" required value={formData.specialization} onChange={handleChange} placeholder="Cardiology" />
                </div>
                <div className="form-group">
                  <label>License Number</label>
                  <input type="text" name="licenseNumber" required value={formData.licenseNumber} onChange={handleChange} placeholder="MCI-12345" />
                </div>
              </>
            )}

            {/* Diagnostic specific fields */}
            {role === 'diagnostic' && (
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label>Department</label>
                <input type="text" name="department" required value={formData.department} onChange={handleChange} placeholder="Radiology, Pathology etc." />
              </div>
            )}
          </div>

          <div className="form-group mt-4">
            <button type="submit" className="btn btn-success" disabled={loading} style={{ width: '100%' }}>
              {loading ? 'Registering...' : 'Create Account'}
            </button>
          </div>
          
          <div className="mt-4" style={{ textAlign: 'center', fontSize: '0.875rem' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--accent-green)', textDecoration: 'none' }}>Login here</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
