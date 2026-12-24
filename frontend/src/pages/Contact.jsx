import { useState } from "react";
import api, { errMsg } from "../api.js";
import { COMPANY } from "../config.js";
export default function Contact() {
  const blank = {
    customerName: "",
    companyName: "",
    email: "",
    mobile: "",
    message: "",
  };
  const [f, setF] = useState(blank);
  const [st, setSt] = useState({ busy: false, error: "", ok: false });
  const set = (e) => setF({ ...f, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setSt({ busy: true, error: "", ok: false });
    try {
      await api.post("/public/inquiries", { ...f, type: "CONTACT" });
      setF(blank);
      setSt({ busy: false, error: "", ok: true });
    } catch (x) {
      setSt({ busy: false, error: errMsg(x), ok: false });
    }
  };
  return (
    <div className="wrap section">
      <h1 className="page-title">Contact Us</h1>
      <div className="contact">
        <div className="info">
          <h3>{COMPANY.name}</h3>
          <p>
            <b>Email:</b>{" "}
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </p>
          <p>
            <b>Phone:</b> <a href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a>
          </p>
          <p>
            <b>Address:</b> {COMPANY.address}
          </p>
          <a
            className="btn wa-btn"
            href={`https://wa.me/${COMPANY.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>
        <form onSubmit={submit}>
          <h3>Send us a message</h3>
          <div className="grid2">
            <label>
              Name *
              <input
                name="customerName"
                value={f.customerName}
                onChange={set}
                required
              />
            </label>
            <label>
              Company
              <input name="companyName" value={f.companyName} onChange={set} />
            </label>
            <label>
              Email *
              <input
                type="email"
                name="email"
                value={f.email}
                onChange={set}
                required
              />
            </label>
            <label>
              Mobile *
              <input name="mobile" value={f.mobile} onChange={set} required />
            </label>
          </div>
          <label>
            Message *
            <textarea
              name="message"
              rows="5"
              value={f.message}
              onChange={set}
              required
            />
          </label>
          {st.error && <p className="err">{st.error}</p>}
          {st.ok && (
            <p className="ok">Thank you! Your message was sent successfully.</p>
          )}
          <button className="btn" disabled={st.busy}>
            {st.busy ? "Sending…" : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
