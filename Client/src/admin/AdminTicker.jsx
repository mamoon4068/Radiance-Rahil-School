import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Megaphone, Pencil, Trash2 } from "lucide-react";
import schoolApi, { adminHeaders } from "../services/schoolApi";

const blank = { text: "", icon: "📢", link: "", sortOrder: 0, isActive: true };
const field = "mt-1 block w-full rounded-lg border border-slate-300 p-3 font-normal focus:border-amber-500";
const panel = "min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";

export default function AdminTicker() {
  const navigate = useNavigate();
  const input = useRef(null);
  const [items, setItems] = useState([]);
  const [draft, setDraft] = useState(blank);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const logout = useCallback(() => {
    sessionStorage.removeItem("adminToken");
    navigate("/admin/login", { replace: true, state: { from: "/admin/ticker" } });
  }, [navigate]);

  const handleError = useCallback((err) => {
    if ([401, 403].includes(err.response?.status)) return logout();
    setError(err.response?.data?.message || "Could not load or save messages. Check the server and refresh.");
  }, [logout]);

  const load = useCallback((signal) =>
    schoolApi.get("/ticker/admin", { ...adminHeaders(), signal })
      .then(({ data }) => {
        if (!Array.isArray(data?.notices)) throw new Error("Invalid ticker response");
        if (!signal?.aborted) setItems(data.notices);
      })
      .catch((err) => {
        if (!signal?.aborted) handleError(err);
      })
      .finally(() => {
        if (!signal?.aborted) setBusy(false);
      }), [handleError]);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  function edit(item) {
    setDraft({ ...blank, ...item });
    setError("");
    setStatus("");
    input.current.focus();
  }

  function update(event) {
    const { name, type, checked, value } = event.target;
    setDraft((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    setStatus("");
  }

  async function save(remove) {
    if (busy) return;
    if (remove && !window.confirm("Delete this ticker message?\n\n" + remove.text)) return;
    setBusy(true);
    setStatus("");
    setError("");
    try {
      if (remove) {
        await schoolApi.delete("/ticker/" + remove._id, adminHeaders());
        if (draft._id === remove._id) setDraft(blank);
        setStatus("Message deleted.");
      } else {
        const { _id, text, icon, link, sortOrder, isActive } = draft;
        const body = { text: text.trim(), icon: icon.trim(), link: link.trim(), sortOrder: Number(sortOrder), isActive };
        if (_id) await schoolApi.put("/ticker/" + _id, body, adminHeaders());
        else await schoolApi.post("/ticker", body, adminHeaders());
        setStatus(_id ? "Message updated." : "Message created.");
        setDraft(blank);
      }
      await load();
    } catch (err) {
      handleError(err);
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-[#0B2340]">
      <nav className="flex flex-wrap items-center gap-4 bg-[#0B2340] px-5 py-4 text-sm text-white">
        <Link to="/admin/notices-events">Notices &amp; Events</Link>
        <Link to="/admin/admissionenquiries">Admission Enquiries</Link>
        <Link to="/">View website</Link>
        <button className="text-sm ml-auto text-[#F4BD50]" onClick={logout}>Logout</button>
      </nav>
      <div className="mx-auto max-w-6xl px-4 py-7">
        <h1 className="flex items-center gap-3 text-2xl font-bold"><Megaphone /> Ticker Bar</h1>
        <p className="mt-2 text-sm text-slate-600">The first 50 active messages appear on the website, lowest order first. Open pages refresh every 30 seconds.</p>
        {status && <p role="status" className="mt-3 text-green-800">{status}</p>}
        {error && <p role="alert" className="mt-3 text-red-700">{error}</p>}
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-[2fr_3fr]">
          <form className={panel} onSubmit={(e) => { e.preventDefault(); save(); }}>
            <h2 className="mb-4 text-lg font-bold">{draft._id ? "Edit message" : "New message"}</h2>
            <fieldset disabled={busy} className="grid min-w-0 gap-4 text-sm font-semibold disabled:opacity-60">
              <label>Message ({draft.text.length}/180)
                <textarea ref={input} name="text" required minLength={3} maxLength={180} rows={3} value={draft.text} onChange={update} className={field} />
              </label>
              <label>Link (optional)
                <input name="link" maxLength={500} placeholder="/admissions or https://…" value={draft.link} onChange={update} className={field} />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label>Icon / emoji<input name="icon" maxLength={20} value={draft.icon} onChange={update} className={field} /></label>
                <label>Display order<input name="sortOrder" type="number" required min={0} max={9999} value={draft.sortOrder} onChange={update} className={field} /></label>
              </div>
              <label className="flex items-center gap-2"><input type="checkbox" name="isActive" checked={draft.isActive} onChange={update} /> Active on website</label>
              <div className="flex flex-wrap gap-3">
                <button className="text-sm rounded-lg bg-[#F4BD50] px-3 py-2">{draft._id ? "Save changes" : "Create message"}</button>
                {draft._id && <button type="button" onClick={() => edit(blank)}>Cancel</button>}
              </div>
            </fieldset>
          </form>
          <section className={panel} aria-busy={busy}>
            <div className="flex justify-between gap-2">
              <h2 className="text-lg font-bold">Messages ({items.length})</h2>
              <button disabled={busy} className="text-[13px] underline" onClick={() => {
                setBusy(true);
                setError("");
                load();
              }}>Refresh</button>
            </div>
            {busy && <p className="mt-3 text-sm">Updating…</p>}
            {!busy && !error && !items.length && <p className="mt-4 text-sm">No messages yet. Create one to show the ticker.</p>}
            <ul className="divide-y divide-slate-200">
              {items.map((item) => (
                <li key={item._id} className="py-4">
                  <div className="flex gap-3 text-xs font-semibold">
                    <span className={item.isActive ? "text-green-700" : "text-slate-500"}>{item.isActive ? "Active" : "Hidden"}</span>
                    <span>Order {item.sortOrder}</span>
                  </div>
                  <p className="mt-2 [overflow-wrap:anywhere]">{item.icon} {item.text}</p>
                  {item.link && <p className="mt-1 break-all text-xs text-slate-500">{item.link}</p>}
                  <div className="mt-2 flex gap-5 text-sm font-semibold">
                    <button disabled={busy} onClick={() => edit(item)} className="text-sm flex items-center gap-1 py-1.5"><Pencil size={15} /> Edit</button>
                    <button disabled={busy} onClick={() => save(item)} className="text-sm flex items-center gap-1 py-1.5 text-red-700"><Trash2 size={15} /> Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
