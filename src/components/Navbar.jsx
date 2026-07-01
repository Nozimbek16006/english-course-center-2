import React, { useState, useEffect, useRef } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { GraduationCap, Trophy, LogOut, ShieldAlert, BookOpen, User, Settings } from 'lucide-react';
import './Navbar.css';

function Navbar({ onAuthClick }) {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        try {
          const docRef = doc(db, "users", currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUserData(docSnap.data());
          }
        } catch (error) {
          console.error("Foydalanuvchi ma'lumotlarini yuklashda xatolik:", error);
        }
      } else {
        setUser(null);
        setUserData(null);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <div className="navbar-logo">
          <GraduationCap className="logo-icon" size={28} />
          <span className="logo-text">IELTS<span className="text-secondary">LMS</span></span>
        </div>

        {/* NAV LINKS */}
        <div className="navbar-links">
          <a href="#tasks" className="nav-link"><BookOpen size={18} /> Vazifalar</a>
          <a href="#materials" className="nav-link">Resurslar</a>

          {userData && (
            <div className="nav-rating-badge">
              <Trophy size={16} style={{ color: '#F97316' }} />
              <span>Ball: {userData.score || 0}</span>
            </div>
          )}

          {userData && userData.role === 'admin' && (
            <a href="#admin" className="nav-link text-accent fw-bold" style={{ color: '#F97316' }}>
              <ShieldAlert size={18} /> Admin Panel
            </a>
          )}
        </div>

        <div className="navbar-auth">
          {user ? (
            <div className="user-dropdown-container" ref={dropdownRef}>

              <button
                className="avatar-trigger-btn"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-label="User menu"
              >
                {userData?.photoURL ? (
                  <img src={userData.photoURL} alt="Profile" className="user-avatar-img" referrerPolicy="no-referrer" />
                ) : (
                  <div className="avatar-placeholder">
                    {userData?.fullName ? userData.fullName.charAt(0).toUpperCase() : 'U'}
                  </div>
                )}
              </button>

              {dropdownOpen && (
                <div className="profile-dropdown-menu">

                  <div className="dropdown-header-info">
                    <p className="dropdown-user-name">{userData?.fullName || 'Foydalanuvchi'}</p>
                    <span className={`dropdown-role-badge ${userData?.role}`}>
                      {userData?.role || 'student'}
                    </span>
                  </div>

                  <hr className="dropdown-divider" />

                  <button className="dropdown-item" onClick={() => { setDropdownOpen(false); alert('Tez kunda: Profil sahifasi'); }}>
                    <User size={16} />
                    <span>Profil</span>
                  </button>

                  <button className="dropdown-item" onClick={() => { setDropdownOpen(false); alert('Tez kunda: Sozlamalar'); }}>
                    <Settings size={16} />
                    <span>Sozlamalar</span>
                  </button>

                  <hr className="dropdown-divider" />

                  <button className="dropdown-item logout-item" onClick={() => { setDropdownOpen(false); signOut(auth); }}>
                    <LogOut size={16} />
                    <span>Log out</span>
                  </button>

                </div>
              )}

            </div>
          ) : (
            <button onClick={onAuthClick} className="btn-login">
              Kirish
            </button>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;