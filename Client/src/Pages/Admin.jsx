import { useCallback, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { api, rupees } from "../api";
import { useAuth } from "../auth";

const FIELDS = ["title", "price", "oldPrice", "category", "level", "duration", "image", "badge", "rating", "students", "contentUrl"];
const input = "w-full rounded border border-white/15 bg-[#060B14] px-3 py-2";
const btn = "rounded border border-[#D4AF37]/50 px-3 py-1 text-sm text-[#E4C342]";
const card = "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0B1221] p-4";

export default function Admin() {
  const { user, loading } = useAuth();
  const [tab, setTab] = useState("courses");
  const [rows, setRows] = useState([]);
  const [stats, setStats] = useState(null);
  const [form, setForm] = useState(null);
  const [message, setMessage] = useState("");
  const isAdmin = user?.role === "admin";

  const load = useCallback(async () => {
    try {
      const [s, d] = await Promise.all([api("/admin/stats"), api(`/admin/${tab}`)]);
      setStats(s);
      setRows(d[tab]);
    } catch (e) { setMessage(e.message); }
  }, [tab]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isAdmin) load();
  }, [isAdmin, load]);

  if (loading) return null;
  if (!isAdmin) return <Navigate to="/login" replace />;

  async function run(path, method, body, question) {
    if (question && !window.confirm(question)) return false;
    try {
      const d = await api(`/admin${path}`, method, body);
      setMessage(d.message || "Saved");
      await load();
      return true;
    } catch (e) { setMessage(e.message); return false; }
  }

  async function save(e) {
    e.preventDefault();
    const ok = await run(form._id ? `/courses/${form._id}` : "/courses", form._id ? "PUT" : "POST", form);
    if (ok) setForm(null);
  }

  const switchTab = (t) => { setRows([]); setForm(null); setMessage(""); setTab(t); };

  return (
    <main className="min-h-screen bg-[#060B14] px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl space-y-4">
        <h1 className="text-3xl font-bold">Admin</h1>
        {stats && <p className="text-gray-400">Revenue {rupees(stats.revenue)}, sales {stats.sales}, students {stats.users}, live courses {stats.courses}</p>}
        <div className="flex gap-2">
          {["courses", "payments", "enquiries"].map((t) => (
            <button key={t} onClick={() => switchTab(t)} className={`${btn} capitalize ${tab === t ? "bg-[#D4AF37]/20" : ""}`}>{t}</button>
          ))}
        </div>
        <p role="status" className="text-amber-300">{message}</p>

        {tab === "courses" && (form ? (
          <form onSubmit={save} className="grid gap-3 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <label key={f} className="text-sm">{f}
                <input className={input} required={f === "title" || f === "price"} type={/price/i.test(f) ? "number" : "text"} min={f === "price" ? 1 : 0}
                  value={form[f] ?? ""} onChange={(e) => setForm({ ...form, [f]: e.target.value })} />
              </label>
            ))}
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.active ?? true} onChange={(e) => setForm({ ...form, active: e.target.checked })} /> Visible on website
            </label>
            <div className="flex gap-2"><button className={btn}>Save course</button><button type="button" className={btn} onClick={() => setForm(null)}>Cancel</button></div>
          </form>
        ) : <button className={btn} onClick={() => setForm({ active: true })}>Add course</button>)}

        {rows.map((r) => (
          <div key={r._id} className={card}>
            {tab === "courses" && <>
              <span>{r.title}, {rupees(r.price)}{!r.active && " (hidden)"}</span>
              <span className="flex gap-2">
                <button className={btn} onClick={() => setForm(r)}>Edit</button>
                <button className={btn} onClick={() => run(`/courses/${r._id}`, "DELETE", undefined, `Delete ${r.title}?`)}>Delete</button>
              </span>
            </>}
            {tab === "payments" && <>
              <span className="text-sm">{r.user?.name} ({r.user?.email})<br />{r.courseTitle}, {rupees(r.amount)}, {r.status}<br />
                <span className="text-gray-500">{new Date(r.createdAt).toLocaleString("en-IN")} {r.paymentId || r.orderId} {r.note}</span></span>
              <span className="flex gap-2">
                <button className={btn} onClick={() => { const note = window.prompt("Note", r.note); if (note !== null) run(`/payments/${r._id}`, "PATCH", { note }); }}>Note</button>
                {r.status === "paid" && <button className={btn} onClick={() => run(`/payments/${r._id}/refund`, "POST", undefined, `Refund ${rupees(r.amount)}?`)}>Refund</button>}
                {["created", "failed"].includes(r.status) && <button className={btn} onClick={() => run(`/payments/${r._id}`, "DELETE", undefined, "Delete this record?")}>Delete</button>}
              </span>
            </>}
            {tab === "enquiries" && <>
              <span className="text-sm">{r.type}: {r.name}, {r.email} {r.phone}<br />{r.course} {r.message}</span>
              <span className="flex gap-2">
                <button className={btn} onClick={() => run(`/enquiries/${r._id}`, "PATCH", { handled: !r.handled })}>{r.handled ? "Handled ✓" : "Mark handled"}</button>
                <button className={btn} onClick={() => run(`/enquiries/${r._id}`, "DELETE", undefined, "Delete this enquiry?")}>Delete</button>
              </span>
            </>}
          </div>
        ))}
      </div>
    </main>
  );
}
