import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Truck, Loader } from 'lucide-react';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const { login, loading, error: authError } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">
            <Truck size={32} />
          </div>
          <h1 className="login-title">TransitOps</h1>
          <p className="login-subtitle">Smart Transport Operations Platform</p>
        </div>

        {(error || authError) && (
          <div className="login-error">
            {error || authError}
          </div>
        )}

        <form className="login-form" onSubmit={handleSubmit}>
          <Input
            label="Email"
            type="email"
            placeholder="admin@transitops.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            icon={<Mail size={18} />}
            required
            disabled={loading}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            icon={<Lock size={18} />}
            required
            disabled={loading}
          />

          <Button 
            type="submit" 
            variant="primary" 
            size="lg" 
            fullWidth
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader size={18} className="spin" /> Signing In...
              </>
            ) : (
              'Sign In'
            )}
          </Button>
        </form>

        <div className="login-footer">
          <p>Demo credentials: admin@transitops.com / admin123</p>
        </div>
      </div>
    </div>
  );
}
