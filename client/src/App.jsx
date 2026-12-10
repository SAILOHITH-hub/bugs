import { useEffect, useMemo, useState } from "react";
import { Activity, AlertCircle, ArrowUpRight, Bug, CheckCircle2, ChevronDown, CircleDot, ClipboardList, Filter, LogOut, MessageSquare, Plus, Search, Shield, UserRound, X } from "lucide-react";
import { request, setToken } from "./api";

const statuses = ["open", "in_progress", "resolved"];
const severities = ["low", "medium", "high", "critical"];
const pretty = (value) => value?.replace("_", " ");
const date = (value) => new Date(value).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("dashboard");
  const [incidents, setIncidents] = useState([]);
  const [assignees, setAssignees] = useState([]);
  const [selected, setSelected] = useState(null);
  const [comments, setComments] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [filters, setFilters] = useState({ search: "", status: "", severity: "" });
  const [authMode, setAuthMode] = useState("login");
  const [auth, setAuth] = useState({ name: "", email: "", password: "", role: "reporter", inviteCode: "" });
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", severity: "medium", assignee: "" });
  const [commentText, setCommentText] = useState("");

  const loadIncidents = async () => {
    const query = new URLSearchParams(Object.fromEntries(Object.entries(filters).filter(([, v]) => v)));
    const data = await request(`/incidents?${query}`);
    setIncidents(data.incidents);
  };
  const loadAssignees = async () => {
    const data = await request("/users/assignees");
    setAssignees(data.users);
  };
  const loadComments = async (id) => {
    const data = await request(`/incidents/${id}/comments`);
    setComments(data.comments);
  };

  useEffect(() => {
    const token = localStorage.getItem("bugs_token");
    if (!token) return;
    request("/auth/me").then(data => setUser(data.user)).catch(() => setToken(null));
  }, []);
  useEffect(() => {
    if (!user) return;
    Promise.all([loadIncidents(), loadAssignees()]).catch(e => setError(e.message));
  }, [user, filters.status, filters.severity, filters.search]);
  useEffect(() => {
    if (selected?._id) {
      request(`/incidents/${selected._id}`).then(d => setSelected(d.incident)).catch(e => setError(e.message));
      loadComments(selected._id).catch(e => setError(e.message));
    }
  }, [selected?._id]);

  const stats = useMemo(() => ({
    total: incidents.length,
    open: incidents.filter(i => i.status === "open").length,
    progress: incidents.filter(i => i.status === "in_progress").length,
    resolved: incidents.filter(i => i.status === "resolved").length
  }), [incidents]);

  async function submitAuth(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      const data = await request(`/auth/${authMode === "login" ? "login" : "register"}`, {
        method: "POST", body: JSON.stringify(auth)
      });
      if (authMode === "login") {
        setToken(data.token); setUser(data.user);
      } else {
        setAuthMode("login"); setMessage("Account created. Sign in with your new account.");
      }
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  async function createIncident(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      await request("/incidents", { method: "POST", body: JSON.stringify(form) });
      setShowCreate(false); setForm({ title: "", description: "", severity: "medium", assignee: "" });
      await loadIncidents();
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  async function updateIncident(patch) {
    try {
      const data = await request(`/incidents/${selected._id}`, { method: "PATCH", body: JSON.stringify(patch) });
      setSelected(data.incident); await loadIncidents();
    } catch (e) { setError(e.message); }
  }
  async function addComment(e) {
    e.preventDefault();
    try {
      await request(`/incidents/${selected._id}/comments`, { method: "POST", body: JSON.stringify({ message: commentText }) });
      setCommentText(""); await loadComments(selected._id);
    } catch (e) { setError(e.message); }
  }
  async function deleteIncident() {
    if (!confirm("Delete this incident and its comments?")) return;
    try { await request(`/incidents/${selected._id}`, { method: "DELETE" }); setSelected(null); await loadIncidents(); }
    catch (e) { setError(e.message); }
  }
  function logout() { setToken(null); setUser(null); setSelected(null); setIncidents([]); }

  if (!user) return <div className="auth-shell">
    <div className="auth-art"><div className="brand"><span className="brand-mark"><Bug size={22}/></span> bugs<span className="brand-dot">.</span></div><div className="hero-copy"><p className="eyebrow">INCIDENT RESPONSE, ORGANIZED</p><h1>Find the issue.<br/><em>Fix it together.</em></h1><p className="muted">A shared workspace for reporting, assigning and resolving software incidents.</p></div><div className="auth-foot"><Shield size={15}/> Built for focused engineering teams</div></div>
    <div className="auth-panel"><form className="auth-form" onSubmit={submitAuth}><div className="mobile-brand"><Bug/> bugs.</div><p className="eyebrow">{authMode === "login" ? "WELCOME BACK" : "GET STARTED"}</p><h2>{authMode === "login" ? "Sign in to Bugs" : "Create your account"}</h2><p className="muted">{authMode === "login" ? "Pick up where your team left off." : "Join your incident response workspace."}</p>
      {message && <div className="notice">{message}</div>}{error && <div className="error"><AlertCircle size={16}/>{error}</div>}
      {authMode === "register" && <><label>Full name<input required value={auth.name} onChange={e=>setAuth({...auth,name:e.target.value})} placeholder="Your name"/></label><label>Account role<select value={auth.role} onChange={e=>setAuth({...auth,role:e.target.value})}><option value="reporter">Reporter</option><option value="assignee">Assignee</option></select></label>{auth.role === "assignee" && <label>Assignee invite code<input required value={auth.inviteCode} onChange={e=>setAuth({...auth,inviteCode:e.target.value})} placeholder="Provided by project owner"/></label>}</>}
      <label>Email address<input type="email" required value={auth.email} onChange={e=>setAuth({...auth,email:e.target.value})} placeholder="you@company.com"/></label><label>Password<input type="password" minLength="6" required value={auth.password} onChange={e=>setAuth({...auth,password:e.target.value})} placeholder="At least 6 characters"/></label><button className="primary full" disabled={busy}>{busy ? "Please wait..." : authMode === "login" ? "Sign in" : "Create account"} <ArrowUpRight size={17}/></button><p className="switch-auth">{authMode === "login" ? "New to Bugs?" : "Already have an account?"} <button type="button" className="text-button" onClick={()=>{setAuthMode(authMode==="login"?"register":"login");setError("");setMessage("");}}> {authMode==="login"?"Create account":"Sign in"}</button></p>
    </form></div>
  </div>;

  return <div className="app-shell">
    <aside className="sidebar"><div className="brand"><span className="brand-mark"><Bug size={21}/></span> bugs<span className="brand-dot">.</span></div><div className="workspace"><span className="workspace-icon">F</span><div><b>Frigga workspace</b><small>Engineering team</small></div><ChevronDown size={15}/></div><p className="nav-label">WORKSPACE</p><button className={`nav-item ${view==="dashboard"?"active":""}`} onClick={()=>{setView("dashboard");setSelected(null)}}><Activity size={18}/> Overview</button><button className={`nav-item ${view==="incidents"?"active":""}`} onClick={()=>{setView("incidents");setSelected(null)}}><ClipboardList size={18}/> All incidents <span className="nav-count">{incidents.length}</span></button><div className="sidebar-bottom"><div className="profile"><div className="avatar">{user.name?.[0]?.toUpperCase()}</div><div className="profile-copy"><b>{user.name}</b><small>{user.role}</small></div><button className="icon-button" title="Sign out" onClick={logout}><LogOut size={17}/></button></div></div></aside>
    <main className="main"><header className="topbar"><div><span className="crumb">Workspace</span><span className="crumb-sep">/</span><b>{selected ? "Incident details" : view === "dashboard" ? "Overview" : "All incidents"}</b></div><div className="top-actions"><span className="live-dot"/> All systems operational <div className="top-avatar">{user.name?.[0]?.toUpperCase()}</div></div></header>
      <div className="content">
        {error && <div className="error page-error"><AlertCircle size={16}/>{error}<button onClick={()=>setError("")}><X size={15}/></button></div>}
        {selected ? <section>
          <button className="back-link" onClick={()=>setSelected(null)}>← Back to incidents</button>
          <div className="detail-head"><div><div className="title-line"><span className={`severity-dot ${selected.severity}`}/><span className="eyebrow">INCIDENT · {selected._id.slice(-6).toUpperCase()}</span></div><h1>{selected.title}</h1><p className="muted">Reported by {selected.reporter?.name || "Unknown"} · {date(selected.createdAt)}</p></div><button className="danger ghost" onClick={deleteIncident}>Delete</button></div>
          <div className="detail-grid"><div className="panel description-panel"><h3>Incident description</h3><p className="description">{selected.description}</p><div className="detail-meta"><span className={`pill ${selected.severity}`}>{selected.severity} severity</span><span className={`pill status-${selected.status}`}>{pretty(selected.status)}</span></div>
            <div className="field-row"><label>Status<select value={selected.status} disabled={user.role!=="assignee" || selected.assignee?._id!==user.id} onChange={e=>updateIncident({status:e.target.value})}>{statuses.map(s=><option value={s} key={s}>{pretty(s)}</option>)}</select></label><label>Assignee<select value={selected.assignee?._id||""} disabled={user.role!=="reporter"} onChange={e=>updateIncident({assignee:e.target.value||null})}><option value="">Unassigned</option>{assignees.map(a=><option key={a._id} value={a._id}>{a.name}</option>)}</select></label></div>
          </div><div className="panel comments-panel"><h3><MessageSquare size={18}/> Discussion <span className="count-badge">{comments.length}</span></h3><div className="comments">{comments.map(c=><div className="comment" key={c._id}><div className="avatar small">{c.author?.name?.[0]?.toUpperCase()}</div><div><b>{c.author?.name} <span className="role-tag">{c.author?.role}</span></b><small>{date(c.createdAt)}</small><p>{c.message}</p></div></div>)}{!comments.length&&<p className="muted">No comments yet. Start the conversation.</p>}</div><form className="comment-form" onSubmit={addComment}><input value={commentText} onChange={e=>setCommentText(e.target.value)} placeholder="Write a comment..." required/><button className="primary square"><ArrowUpRight size={17}/></button></form></div></div>
        </section> : <>
          <div className="page-heading"><div><p className="eyebrow">ENGINEERING OPERATIONS</p><h1>{view==="dashboard"?"Incident overview":"All incidents"}</h1><p className="muted">Track issues, coordinate ownership, and keep work moving.</p></div><button className="primary" onClick={()=>setShowCreate(true)}><Plus size={18}/> Report incident</button></div>
          <div className="stats-grid"><Stat icon={<ClipboardList/>} label="Total incidents" value={stats.total} tone="violet"/><Stat icon={<CircleDot/>} label="Open" value={stats.open} tone="orange"/><Stat icon={<Activity/>} label="In progress" value={stats.progress} tone="blue"/><Stat icon={<CheckCircle2/>} label="Resolved" value={stats.resolved} tone="green"/></div>
          <div className="section-heading"><div><h2>{view==="dashboard"?"Recent incidents":"Incident queue"}</h2><p className="muted">A live view of your team's reported issues.</p></div><span className="results-count">{incidents.length} results</span></div>
          <div className="filters"><div className="search-box"><Search size={17}/><input placeholder="Search incidents..." value={filters.search} onChange={e=>setFilters({...filters,search:e.target.value})}/></div><div className="select-filter"><Filter size={15}/><select value={filters.severity} onChange={e=>setFilters({...filters,severity:e.target.value})}><option value="">All severity</option>{severities.map(s=><option key={s}>{s}</option>)}</select></div><div className="select-filter"><select value={filters.status} onChange={e=>setFilters({...filters,status:e.target.value})}><option value="">All status</option>{statuses.map(s=><option key={s} value={s}>{pretty(s)}</option>)}</select></div></div>
          <div className="panel table-panel"><div className="table-wrap"><table><thead><tr><th>INCIDENT</th><th>SEVERITY</th><th>STATUS</th><th>ASSIGNEE</th><th>REPORTED</th><th></th></tr></thead><tbody>{incidents.slice(0, view==="dashboard"?8:100).map(i=><tr key={i._id} onClick={()=>setSelected(i)}><td><div className="incident-name"><span className={`severity-dot ${i.severity}`}/><div><b>{i.title}</b><small>#{i._id.slice(-6).toUpperCase()}</small></div></div></td><td><span className={`pill ${i.severity}`}>{i.severity}</span></td><td><span className={`pill status-${i.status}`}>{pretty(i.status)}</span></td><td>{i.assignee?.name || <span className="muted">Unassigned</span>}</td><td>{date(i.createdAt)}</td><td><ArrowUpRight size={16}/></td></tr>)}</tbody></table>{!incidents.length&&<div className="empty"><Bug size={28}/><b>No incidents found</b><p>Try changing filters or report your first incident.</p></div>}</div></div>
        </>}
      </div>
    </main>
    {showCreate && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowCreate(false)}}><form className="modal" onSubmit={createIncident}><div className="modal-head"><div><p className="eyebrow">NEW REPORT</p><h2>Report an incident</h2></div><button type="button" className="icon-button" onClick={()=>setShowCreate(false)}><X/></button></div><label>Incident title<input required maxLength="140" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. API requests returning 500 errors"/></label><label>Description<textarea required maxLength="5000" rows="5" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="What happened? Include impact and steps to reproduce."/></label><div className="field-row"><label>Severity<select value={form.severity} onChange={e=>setForm({...form,severity:e.target.value})}>{severities.map(s=><option key={s}>{s}</option>)}</select></label><label>Assign to<select value={form.assignee} onChange={e=>setForm({...form,assignee:e.target.value})}><option value="">Unassigned</option>{assignees.map(a=><option key={a._id} value={a._id}>{a.name}</option>)}</select></label></div><div className="modal-actions"><button type="button" className="secondary" onClick={()=>setShowCreate(false)}>Cancel</button><button className="primary" disabled={busy}>{busy?"Submitting...":"Create incident"} <ArrowUpRight size={16}/></button></div></form></div>}
  </div>;
}

function Stat({icon,label,value,tone}) { return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><small>{label}</small><strong>{value}</strong></div></div>; }
export default App;
