import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import ReadingTask from './components/ReadingTask';
import { auth, db } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, collection, onSnapshot, addDoc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { Star, ShieldAlert, PlusCircle, BookOpen, AlertCircle, FileCode, Trash2, Edit3, Check } from 'lucide-react';
import './App.css';

function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [activeTask, setActiveTask] = useState(null);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState('student');

  const [tasks, setTasks] = useState([]);

  const [taskTitle, setTaskTitle] = useState('');
  const [taskFileUrl, setTaskFileUrl] = useState('');
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [adminError, setAdminError] = useState('');
  const [adminSuccess, setAdminSuccess] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        try {
          const docRef = doc(db, "users", currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setRole(docSnap.data().role);
          }
        } catch (err) {
          console.error("Rolni yuklashda xatolik:", err);
        }
      } else {
        setUser(null);
        setRole('student');
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const tasksRef = collection(db, "tasks");
    const unsubscribe = onSnapshot(tasksRef, (snapshot) => {
      const taskList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTasks(taskList);
    });
    return () => unsubscribe();
  }, []);

  const handleSaveTask = async (e) => {
    e.preventDefault();
    setAdminError('');
    setAdminSuccess('');

    if (!taskTitle.trim() || !taskFileUrl.trim()) {
      setAdminError("Iltimos, barcha maydonlarni to'ldiring!");
      return;
    }

    const clearUrl = taskFileUrl.startsWith('/') ? taskFileUrl : `/${taskFileUrl}`;

    try {
      if (editingTaskId) {
        const taskRef = doc(db, "tasks", editingTaskId);
        await updateDoc(taskRef, {
          title: taskTitle,
          fileUrl: clearUrl,
          updatedAt: serverTimestamp()
        });
        setAdminSuccess("Vazifa muvaffaqiyatli yangilandi!");
        setEditingTaskId(null);
      } else {
        await addDoc(collection(db, "tasks"), {
          title: taskTitle,
          fileUrl: clearUrl,
          createdAt: serverTimestamp()
        });
        setAdminSuccess("Yangi HTML vazifa muvaffaqiyatli qo'shildi!");
      }
      setTaskTitle('');
      setTaskFileUrl('');
    } catch (err) {
      setAdminError("Amalni bajarishda xatolik: " + err.message);
    }
  };

  const handleEditClick = (task) => {
    setEditingTaskId(task.id);
    setTaskTitle(task.title);
    setTaskFileUrl(task.fileUrl);
    document.getElementById('admin')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm("Haqiqatan ham ushbu vazifani o'chirib tashlamoqchimisiz?")) {
      try {
        await deleteDoc(doc(db, "tasks", taskId));
        setAdminSuccess("Vazifa muvaffaqiyatli o'chirildi!");
        if (activeTask && activeTask.id === taskId) {
          setActiveTask(null); // Agar hozir o'sha dars ochiq bo'lsa yopib yuborish
        }
      } catch (err) {
        setAdminError("O'chirishda xatolik yuz berdi: " + err.message);
      }
    }
  };

  const cancelEdit = () => {
    setEditingTaskId(null);
    setTaskTitle('');
    setTaskFileUrl('');
  };

  return (
    <div>
      <Navbar onAuthClick={() => setIsAuthOpen(true)} />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />

      <header className="hero-section">
        <div className="hero-container">
          <div className="hero-badge">
            <Star size={16} style={{ fill: '#F97316', color: '#F97316' }} />
            <span>O'zbekistondagi Eng Tizimli Ingliz Tili Markazi</span>
          </div>
          <h1 className="hero-title">
            Natija Faqat <span className="text-secondary">To'g'ri Tizim</span> Va Harakat Bilandir
          </h1>
          <p className="hero-subtitle">
            Biz har bir talabaning o'zlashtirishini individual tahlil qilamiz va eng sara o'quv resurslari bilan ta'minlaymiz.
          </p>
        </div>
      </header>

      {user && (
        <section id="tasks" className="section-container">
          <h2 className="section-title">Sizning Vazifalaringiz</h2>

          {!activeTask ? (
            <div>
              {tasks.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', background: '#f8fafc', borderRadius: '12px', border: '2px dashed #cbd5e1' }}>
                  <p style={{ fontWeight: 600, color: '#64748b', fontSize: '1.1rem' }}>
                    🍂 Hozircha hech qanday vazifa yuklanmagan. Ustozingiz dars qo'shishini kuting.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
                  {tasks.map((task) => (
                    <div key={task.id} style={{ padding: '2rem', background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', position: 'relative' }}>

                      {role === 'admin' && (
                        <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', gap: '0.5rem' }}>
                          <button
                            onClick={() => handleEditClick(task)}
                            style={{ background: '#f1f5f9', border: 'none', padding: '0.4rem', borderRadius: '6px', cursor: 'pointer', color: '#475569' }}
                            title="Tahrirlash"
                          >
                            <Edit3 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteTask(task.id)}
                            style={{ background: '#fee2e2', border: 'none', padding: '0.4rem', borderRadius: '6px', cursor: 'pointer', color: '#ef4444' }}
                            title="O'chirish"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      )}

                      <h3 style={{ color: '#0F172A', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', paddingRight: role === 'admin' ? '3rem' : '0' }}>
                        <BookOpen size={20} style={{ color: '#38BDF8' }} /> {task.title}
                      </h3>
                      <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Fayl yo'li: <code style={{background: '#f1f5f9', padding: '2px 4px', borderRadius: '4px'}}>{task.fileUrl}</code></p>

                      <button
                        className="hero-btn-primary"
                        style={{ width: '100%', padding: '0.6rem' }}
                        onClick={() => setActiveTask(task)}
                      >
                        Testni Boshlash
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div>
              <button
                onClick={() => setActiveTask(null)}
                style={{ background: '#ef4444', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', marginBottom: '1rem', fontWeight: 'bold' }}
              >
                ← Orqaga (Ro'yxatga qaytish)
              </button>
              <ReadingTask taskUrl={activeTask.fileUrl} taskId={activeTask.id} />
            </div>
          )}
        </section>
      )}

      {user && role === 'admin' && (
        <section id="admin" className="section-container" style={{ background: '#f8fafc', borderRadius: '16px', marginTop: '4rem', padding: '3rem 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <ShieldAlert size={28} style={{ color: '#F97316' }} />
            <h2 style={{ margin: 0, color: '#0F172A' }}>
              {editingTaskId ? "Admin Panel — Vazifani Tahrirlash" : "Admin Panel — Yangi Vazifa Qo'shish"}
            </h2>
          </div>

          {adminError && <div style={{ color: '#ef4444', background: '#fef2f2', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><AlertCircle size={18}/>{adminError}</div>}
          {adminSuccess && <div style={{ color: '#10B981', background: '#ecfdf5', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem' }}>🎉 {adminSuccess}</div>}

          <form onSubmit={handleSaveTask} style={{ display: 'grid', gap: '1.25rem', maxWidth: '600px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: 600, color: '#475569' }}>Vazifa Sarlavhasi (Mavzusi)</label>
              <input
                type="text"
                placeholder="Masalan: Reading Passage 1: Climate Change"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: 600, color: '#475569' }}>HTML fayl yo'li (Public ichidagi fayl nomi)</label>
              <input
                type="text"
                placeholder="Masalan: reading-passage-1.html"
                value={taskFileUrl}
                onChange={(e) => setTaskFileUrl(e.target.value)}
                style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="hero-btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: 'fit-content', padding: '0.75rem 2rem' }}>
                {editingTaskId ? <Check size={18} /> : <PlusCircle size={18} />}
                {editingTaskId ? "O'zgarishlarni Saqlash" : "Vazifani Yuklash"}
              </button>

              {editingTaskId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  style={{ background: '#64748b', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Bekor qilish
                </button>
              )}
            </div>
          </form>
        </section>
      )}
    </div>
  );
}

export default App;