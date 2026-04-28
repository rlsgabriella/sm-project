import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { authorizedClients } from '../data/authConfig';
import './Login.css';

const pageTransition = {
  type: "tween",
  ease: "easeInOut",
  duration: 0.4
} as const;

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate network delay for better UX
    setTimeout(() => {
      const client = authorizedClients.find(
        (c) => c.email === email && c.password === password
      );

      if (client) {
        login({ id: client.id, email: client.email, nome: client.nome });
        navigate('/dashboard');
      } else {
        setError('Acesso não autorizado. Verifique seus dados.');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <motion.div 
      className="login-container"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={pageTransition}
    >
      <button className="back-btn" onClick={() => navigate('/')}>
        <ArrowLeft size={20} /> Voltar
      </button>

      <div className="login-box">
        <div className="login-logo">
          SOCIALFLOW<span>®</span>
        </div>
        <h2 className="login-title">Área do Cliente</h2>
        <p className="login-subtitle">Acesse sua conta para visualizar seus relatórios e materiais.</p>

        <AnimatePresence>
          {error && (
            <motion.div 
              className="login-error"
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 20 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            >
              <AlertCircle size={18} />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="email">E-mail</label>
            <input 
              type="email" 
              id="email" 
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Senha</label>
            <input 
              type="password" 
              id="password" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              required 
            />
          </div>
          
          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? <Loader2 className="spinner" size={20} /> : 'ENTRAR'}
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default Login;
