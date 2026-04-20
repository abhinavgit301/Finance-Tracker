import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion as Motion } from 'framer-motion';
import { MdEmail, MdLock, MdPerson } from 'react-icons/md';
import { FcGoogle } from 'react-icons/fc';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, signup, googleSignIn, resetPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password || (!isLogin && !name)) {
      return toast.error("Please fill in all fields.");
    }
    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters.");
    }

    try {
      setLoading(true);
      if (isLogin) {
        await login(email, password);
        toast.success("Successfully logged in!");
      } else {
        await signup(email, password, name);
        toast.success("Account created successfully!");
      }
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    try {
      setLoading(true);
      await googleSignIn();
      toast.success("Authenticated with Google!");
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) return toast.error("Please enter your email first.");
    try {
      await resetPassword(email);
      toast.success("Password reset email sent!");
    } catch (error) {
      toast.error(error.message.replace("Firebase: ", ""));
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-color)', position: 'relative', overflow: 'hidden' }}>
       {/* Background decorative elements */}
       <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '500px', height: '500px', background: 'rgba(79, 70, 229, 0.15)', borderRadius: '50%', filter: 'blur(100px)' }} />
       <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '400px', height: '400px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%', filter: 'blur(100px)' }} />
       
       <Motion.div 
         initial={{ opacity: 0, y: 20, scale: 0.95 }}
         animate={{ opacity: 1, y: 0, scale: 1 }}
         transition={{ duration: 0.5, type: 'spring' }}
         className="glass-card" 
         style={{ width: '100%', maxWidth: '440px', padding: '3.5rem 3rem', zIndex: 10, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}
       >
         <div className="text-center mb-8">
           <div style={{ width: '64px', height: '64px', background: 'var(--primary)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: 'white', fontSize: '2rem', fontWeight: 'bold', boxShadow: '0 10px 15px -3px rgba(79, 70, 229, 0.4)' }}>
             FS
           </div>
           <h2 className="title-xl mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
           <p className="text-sm text-muted">Securely manage your personal finances.</p>
         </div>

         <form onSubmit={handleSubmit} className="flex-column" style={{ gap: '1.25rem' }}>
           {!isLogin && (
             <div className="input-group" style={{ marginBottom: 0 }}>
               <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MdPerson /> Full Name</label>
               <input type="text" className="input-field" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} disabled={loading} />
             </div>
           )}
           
           <div className="input-group" style={{ marginBottom: 0 }}>
             <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MdEmail /> Email Address</label>
             <input type="email" className="input-field" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} disabled={loading} />
           </div>

           <div className="input-group" style={{ marginBottom: 0 }}>
             <div className="flex-between">
               <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MdLock /> Password</label>
               {isLogin && <button type="button" onClick={handleForgotPassword} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.8rem', cursor: 'pointer', fontWeight: 600 }}>Forgot?</button>}
             </div>
             <input type="password" className="input-field" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} disabled={loading} />
           </div>

           <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', marginTop: '0.5rem', fontWeight: 600, fontSize: '1.05rem', boxShadow: '0 4px 14px 0 rgba(79, 70, 229, 0.39)' }} disabled={loading}>
             {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
           </button>
         </form>

         <div style={{ display: 'flex', alignItems: 'center', margin: '2rem 0', color: 'var(--text-muted)' }}>
           <hr style={{ flex: 1, border: 'none', borderTop: '1px solid var(--border)' }} />
           <span style={{ padding: '0 1rem', fontSize: '0.85rem' }}>Or continue with</span>
           <hr style={{ flex: 1, border: 'none', borderTop: '1px solid var(--border)' }} />
         </div>

         <button 
           type="button" 
           className="btn btn-outline" 
           style={{ width: '100%', padding: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', fontWeight: 600, background: 'var(--bg-color)', border: '1px solid var(--border)' }}
           onClick={handleGoogleAuth}
           disabled={loading}
         >
           <FcGoogle size={24} /> Google
         </button>

         <p className="text-center mt-6 text-sm">
           {isLogin ? "Don't have an account? " : "Already have an account? "}
           <button type="button" onClick={() => setIsLogin(!isLogin)} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' }}>
             {isLogin ? "Sign up" : "Sign in"}
           </button>
         </p>
       </Motion.div>
    </div>
  );
}
