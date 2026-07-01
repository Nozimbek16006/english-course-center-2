import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { CheckCircle, XCircle, RefreshCw, Award } from 'lucide-react';
import './ReadingTask.css';

function ReadingTask({ taskUrl }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleMessage = async (event) => {
      if (event.data && event.data.type === "READING_RESULT") {
        const { score, total } = event.data;
        const wrong = total - score;

        setResult({ score, total, wrong });

        const user = auth.currentUser;
        if (user) {
          setLoading(true);
          try {
            const userRef = doc(db, "users", user.uid);
            const userSnap = await getDoc(userRef);
            if (userSnap.exists()) {
              const currentScore = userSnap.data().score || 0;
              await updateDoc(userRef, {
                score: currentScore + score
              });
            }
          } catch (error) {
            console.error("Ballni saqlashda xatolik:", error);
          } finally {
            setLoading(false);
          }
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <div className="reading-task-container">
      {!result ? (
        <iframe src={taskUrl} title="IELTS Reading Test" className="reading-iframe" />
      ) : (
        <div className="result-screen">
          <Award size={64} style={{ color: '#F97316', marginBottom: '1rem' }} />
          <h2>Sizning Natijangiz Hisoblandi!</h2>

          <div className="stats-dashboard" style={{ display: 'flex', gap: '2rem', margin: '1.5rem 0' }}>
            <div className="stat-item" style={{ background: '#ecfdf5', color: '#10B981', padding: '1rem 2rem', borderRadius: '12px', textAlign: 'center', border: '1px solid #a7f3d0' }}>
              <CheckCircle size={24} style={{ margin: '0 auto 0.5rem' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{result.score}</div>
              <div style={{ fontSize: '0.85rem' }}>To'g'ri javob</div>
            </div>

            <div className="stat-item" style={{ background: '#fef2f2', color: '#ef4444', padding: '1rem 2rem', borderRadius: '12px', textAlign: 'center', border: '1px solid #fca5a5' }}>
              <XCircle size={24} style={{ margin: '0 auto 0.5rem' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{result.wrong}</div>
              <div style={{ fontSize: '0.85rem' }}>Xato javob</div>
            </div>
          </div>

          <p className="score-text">
            Umumiy o'zlashtirish: <strong>{result.score}</strong> / {result.total}
          </p>
          <p className="info-text">
            {loading ? "Natija bazaga yuklanmoqda..." : "Ballaringiz profilingiz hisobiga muvaffaqiyatli yozildi!"}
          </p>
          <button className="btn-retry" onClick={() => setResult(null)}>
            <RefreshCw size={16} /> Qayta topshirish
          </button>
        </div>
      )}
    </div>
  );
}

export default ReadingTask;