import React, { useState } from "react";
import { registerUser, loginUser, loginWithGoogle } from "../firebase";
import { X, Mail, Lock, User, AlertCircle } from "lucide-react";
import "./AuthModal.css";

function AuthModal({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        await loginUser(email, password);
      } else {
        if (!fullName.trim()) {
          throw new Error("Iltimos, ism-sharifingizni kiriting");
        }
        await registerUser(email, password, fullName);
      }
      onClose();
      resetForm();
    } catch (err) {

      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
        setError("Email yoki parol noto'g'ri!");
      } else if (err.code === "auth/email-already-in-use") {
        setError("Bu email allaqachon ro'yxatdan o'tgan!");
      } else if (err.code === "auth/weak-password") {
        setError("Parol kamida 6 ta belgidan iborat bo'lishi kerak!");
      } else {
        setError(err.message || "Xatolik yuz berdi. Qayta urinib ko'ring.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      await loginWithGoogle();
      onClose();
      resetForm();
    } catch (err) {
      console.error(err);
      if (err.code !== "auth/popup-closed-by-user") {
        setError("Google orqali kirishda xatolik yuz berdi.");
      }
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setFullName("");
    setError("");
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>

        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="modal-header">
          <h2>{isLogin ? "Tizimga Kirish" : "Ro'yxatdan O'tish"}</h2>
          <p>{isLogin ? "LMS platformasiga xush kelibsiz" : "Yangi profil yarating va darslarni boshlang"}</p>
        </div>

        {error && (
          <div className="modal-error-badge">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="modal-form">
          {!isLogin && (
            <div className="input-group">
              <label><User size={16} /> Ism-sharifingiz</label>
              <input
                type="text"
                placeholder="Nozimbek O'rinov"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required={!isLogin}
              />
            </div>
          )}

          <div className="input-group">
            <label><Mail size={16} /> Email manzilingiz</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label><Lock size={16} /> Parol</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-submit-form" disabled={loading}>
            {loading ? "Yuklanmoqda..." : (isLogin ? "Kirish" : "Ro'yxatdan o'tish")}
          </button>
        </form>

        <div className="google-divider-zone">
          <p className="divider-text">yoki</p>
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="btn-google-auth"
            disabled={loading}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" className="google-icon-svg">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            Google orqali kirish
          </button>
        </div>

        <div className="modal-footer-toggle">
          {isLogin ? (
            <p>Profilingiz yo'qmi? <span onClick={() => { setIsLogin(false); setError(""); }}>Ro'yxatdan o'ting</span></p>
          ) : (
            <p>Profilingiz bormi? <span onClick={() => { setIsLogin(true); setError(""); }}>Tizimga kiring</span></p>
          )}
        </div>

      </div>
    </div>
  );
}

export default AuthModal;