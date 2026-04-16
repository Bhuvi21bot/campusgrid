'use client';
import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import { IC } from '@/components/Icons';
import { REV_SUBJECTS } from '@/lib/data';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

type RevStatus = 'Under Review' | 'Approved' | 'Rejected' | 'Pending';
const ST: Record<string, { label: string; bg: string; color: string }> = {
  'Under Review': { label: 'Under Review', bg: 'rgba(245,158,11,0.12)', color: 'var(--warning)' },
  'Approved': { label: 'Approved', bg: 'rgba(34,197,94,0.12)', color: 'var(--success)' },
  'Rejected': { label: 'Rejected', bg: 'rgba(239,68,68,0.12)', color: 'var(--danger)' },
  'Pending': { label: 'Pending Payment', bg: 'rgba(79,110,247,0.12)', color: 'var(--primary)' },
};

export default function RevaluationPage() {
  const [revs, setRevs] = useState<any[]>([]);
  const [selSubj, setSelSubj] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchRevs();
    
    // Load Razorpay script
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  async function fetchRevs() {
    try {
      const res = await fetch(`${API_URL}/revaluation?studentId=1`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setRevs(data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    }
  }

  async function handlePayment(revaluation: any) {
    try {
      // 1. Create Order
      const orderRes = await fetch(`${API_URL}/revaluation/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: 500, // Hardcoded fee
          currency: 'INR',
          receipt: revaluation._id,
        }),
      });
      const order = await orderRes.json();

      if (!orderRes.ok) throw new Error(order.error || 'Failed to create order');

      // 2. Open Razorpay
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'placeholder_key_id',
        amount: order.amount,
        currency: order.currency,
        name: 'CampusGrid',
        description: `Revaluation Fee: ${revaluation.subject}`,
        image: '/logo.png', // Optional
        order_id: order.id,
        handler: async function (response: any) {
          // 3. Verify Payment
          setLoading(true);
          try {
            const verifyRes = await fetch(`${API_URL}/revaluation/verify-payment`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                revaluationId: revaluation._id,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyData.status === 'ok') {
              setSubmitted(true);
              setTimeout(() => setSubmitted(false), 3000);
              fetchRevs();
            } else {
              alert('Payment verification failed.');
            }
          } catch (err) {
            console.error('Verification error:', err);
            alert('Payment verification failed.');
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: 'Priya Sharma',
          email: 'priya@example.com',
        },
        theme: {
          color: '#4f6ef7',
        },
        modal: {
          ondismiss: function() {
            setLoading(false);
            fetchRevs();
          }
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err: any) {
      console.error('Payment error:', err);
      alert(err.message || 'Failed to initiate payment.');
      setLoading(false);
    }
  }

  async function submitRev() {
    if (!selSubj || loading) return;
    setLoading(true);
    const parts = selSubj.split(' — ');
    
    try {
      // 1. Create Revaluation record
      const res = await fetch(`${API_URL}/revaluation`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: '1',
          subject: parts[1],
          semester: 6,
          currentMarks: 45,
          reason,
        }),
      });
      const newRev = await res.json();
      
      if (res.ok) {
        setSelSubj('');
        setReason('');
        // 2. Initiate Payment
        handlePayment(newRev);
      } else {
        alert(newRev.error?.[0]?.message || newRev.error || 'Failed to submit request.');
        setLoading(false);
      }
    } catch (err) {
      console.error('Submit error:', err);
      alert('An error occurred. Please try again.');
      setLoading(false);
    }
  }

  return (
    <Layout>
      <div className="py-12">
        <div className="container" style={{ maxWidth: 1000 }}>
          <div className="text-center mb-12">
            <h1 className="section-title">Revaluation Portal</h1>
            <p className="section-sub">Submit and track your academic revaluation requests. A processing fee of ₹500 applies.</p>
          </div>

          <div style={{ display: 'grid', gap: 32, gridTemplateColumns: '1fr 1.5fr' }}>
            {/* Form */}
            <div className="card" style={{ padding: 28, height: 'fit-content' }}>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
                <i className="bi bi-plus-circle text-primary" /> New Request
              </div>
              {submitted && (
                <div style={{ marginBottom: 16, padding: '12px', borderRadius: 12, background: 'var(--primary-subtle)', border: '1px solid var(--primary)', color: 'var(--primary)', fontSize: 13 }}>
                  <i className="bi bi-check-circle-fill mr-2" /> Payment successful and request submitted!
                </div>
              )}
              <div style={{ marginBottom: 16 }}>
                <label className="section-label" style={{ fontSize: 10 }}>Select Subject</label>
                <select value={selSubj} onChange={e => setSelSubj(e.target.value)} className="input" style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <option value="" style={{ background: 'var(--bg2)' }}>Choose a subject...</option>
                  {REV_SUBJECTS.map(s => <option key={s} value={s} style={{ background: 'var(--bg2)' }}>{s}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 24 }}>
                <label className="section-label" style={{ fontSize: 10 }}>Reason</label>
                <textarea value={reason} onChange={e => setReason(e.target.value)} className="input" rows={4} placeholder="Why are you requesting a revaluation?" style={{ background: 'rgba(255,255,255,0.05)' }} />
              </div>
              <button 
                className="btn btn-primary" 
                style={{ width: '100%', borderRadius: 12 }} 
                onClick={submitRev} 
                disabled={!selSubj || loading}
              >
                {loading ? (
                  <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true" />
                ) : null}
                {loading ? 'Processing...' : 'Submit & Pay ₹500'}
              </button>
              <div style={{ marginTop: 12, fontSize: 11, color: 'var(--text3)', textAlign: 'center' }}>
                Secure payment via Razorpay
              </div>
            </div>

            {/* History */}
            <div className="card" style={{ padding: 28 }}>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Past Requests ({revs.length})</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {revs.length === 0 && !loading && (
                  <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text3)' }}>No requests found.</div>
                )}
                {revs.map(r => {
                  const s = ST[r.status] || ST[r.paymentStatus] || ST['Pending'];
                  const isPaid = r.paymentStatus === 'Completed';
                  
                  return (
                    <div key={r._id} style={{ padding: 16, borderRadius: 16, background: 'rgba(0,0,0,0.02)', border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                        <div>
                          <div style={{ fontWeight: 700 }}>{r.subject}</div>
                          <div style={{ fontSize: 12, color: 'var(--text2)' }}>Sem {r.semester} • {new Date(r.createdAt).toLocaleDateString()} • {r._id.slice(-6).toUpperCase()}</div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: 4 }}>
                          <span style={{ fontSize: 10, padding: '4px 10px', borderRadius: 99, background: s.bg, color: s.color, border: `1px solid ${s.color}44`, fontWeight: 700 }}>
                            {s.label}
                          </span>
                          {!isPaid && (
                             <button 
                              onClick={() => handlePayment(r)}
                              style={{ fontSize: 10, color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, textDecoration: 'underline' }}
                             >
                               Retry Payment
                             </button>
                          )}
                        </div>
                      </div>
                      {r.reason && <div style={{ fontSize: 12, marginTop: 8, color: 'var(--text2)' }}>Reason: "{r.reason}"</div>}
                      {r.remark && <div style={{ fontSize: 12, marginTop: 8, color: 'var(--text2)' }}>Note: "{r.remark}"</div>}
                      {r.revised && (
                        <div style={{ fontSize: 13, marginTop: 8, fontWeight: 600 }}>
                          Grade: <span style={{ textDecoration: 'line-through', color: 'var(--text3)' }}>{r.orig}</span> → <span style={{ color: 'var(--success)' }}>{r.revised}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
