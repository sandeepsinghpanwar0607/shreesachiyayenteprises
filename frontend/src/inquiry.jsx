import { createContext, useContext, useState } from 'react';
import api, { errMsg } from './api.js';
const Ctx = createContext(null);
export const useInquiry = () => useContext(Ctx);
const blank = { customerName: '', companyName: '', email: '', mobile: '', productName: '', modelNumber: '', quantity: '', message: '' };

export function InquiryProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(blank);
  const [state, setState] = useState({ busy: false, error: '', done: null });
  const show = p => { setForm({ ...blank, productName: p?.name || '', modelNumber: p?.modelNumber || '' }); setState({ busy: false, error: '', done: null }); setOpen(true); };
  const set = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setState({ busy: true, error: '', done: null });
    try { const r = await api.post('/public/inquiries', { ...form, type: 'PRODUCT' }); setState({ busy: false, error: '', done: r.data }); }
    catch (err) { setState({ busy: false, error: errMsg(err), done: null }); }
  };
  return (
    <Ctx.Provider value={show}>
      {children}
      {open && (
        <div className="backdrop" onClick={() => setOpen(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">
            <button className="x" onClick={() => setOpen(false)} aria-label="Close">×</button>
            {state.done ? (
              <div className="success"><div className="tick">✓</div><h3>Enquiry submitted successfully</h3>
                <p>Reference #{state.done.id}. Our team will contact you shortly.{state.done.emailSent ? ' A confirmation has been sent to your email.' : ''}</p>
                <button className="btn" onClick={() => setOpen(false)}>Close</button></div>
            ) : (
              <form onSubmit={submit}>
                <h3>Send Inquiry</h3>
                <div className="grid2">
                  <label>Customer Name *<input name="customerName" value={form.customerName} onChange={set} required /></label>
                  <label>Company Name *<input name="companyName" value={form.companyName} onChange={set} required /></label>
                  <label>Email Address *<input type="email" name="email" value={form.email} onChange={set} required /></label>
                  <label>Mobile Number *<input name="mobile" value={form.mobile} onChange={set} required pattern="[0-9+\-\s]{8,15}" title="Enter a valid mobile number" /></label>
                  <label>Selected Product *<input name="productName" value={form.productName} onChange={set} required /></label>
                  <label>Model Number *<input name="modelNumber" value={form.modelNumber} onChange={set} required /></label>
                  <label>Quantity Required *<input name="quantity" value={form.quantity} onChange={set} required /></label>
                </div>
                <label>Message *<textarea name="message" rows="4" value={form.message} onChange={set} required /></label>
                {state.error && <p className="err">{state.error}</p>}
                <button className="btn" disabled={state.busy}>{state.busy ? 'Sending…' : 'Submit Inquiry'}</button>
              </form>
            )}
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
