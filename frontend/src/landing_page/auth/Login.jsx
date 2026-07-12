import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Truck } from 'lucide-react';
import Input from '../../components/Input';
import Button from '../../components/Button';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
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

        <form className="login-form" onSubmit={handleSubmit}>
          <Input
            label="Email"
            type="email"
            placeholder="admin@transitops.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            icon={<Mail size={18} />}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            icon={<Lock size={18} />}
            required
          />

          <Button type="submit" variant="primary" size="lg" fullWidth>
            Sign In
          </Button>
        </form>

        <div className="login-footer">
          <p>Demo credentials: admin@transitops.com / admin123</p>
        </div>
      </div>
    </div>
  );
}
