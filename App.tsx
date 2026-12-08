import { useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import { BookOpen, GraduationCap, LockKeyhole, ShieldCheck } from "lucide-react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home, { type Session } from "./pages/Home";

type LoginMode = "faculty" | "student";
type Account = { id: string; password: string; name: string; role: Session["role"]; studentId?: string; authorizedSubjects?: string[] };

const accounts: Account[] = [
  { id: "faculty.priya", password: "demo123", name: "Dr. Priya Nair", role: "Faculty", authorizedSubjects: ["All subjects"] },
  { id: "faculty.kshah", password: "demo123", name: "Prof. K. Shah", role: "Faculty", authorizedSubjects: ["Java", "Python", "Web Development"] },
  { id: "faculty.ravi", password: "demo123", name: "Dr. Ravi Menon", role: "Faculty", authorizedSubjects: ["DSA / Data Structures", "DBMS", "Operating Systems"] },
  { id: "student.meera", password: "demo123", name: "Meera Iyer", role: "Student", studentId: "STU-1765" },
  { id: "student.aarav", password: "demo123", name: "Aarav Menon", role: "Student", studentId: "STU-1842" },
  { id: "student.rohan", password: "demo123", name: "Rohan Das", role: "Student", studentId: "STU-1921" },
  { id: "student.ananya", password: "demo123", name: "Ananya Rao", role: "Student", studentId: "STU-1654" },
];

function Login({ onLogin }: { onLogin: (session: Session) => void }) {
  const [mode, setMode] = useState<LoginMode>("faculty");
  const [identifier, setIdentifier] = useState("faculty.priya");
  const [password, setPassword] = useState("demo123");
  const [error, setError] = useState("");
  const available = accounts.filter(account => account.role === (mode === "faculty" ? "Faculty" : "Student"));

  const switchMode = (nextMode: LoginMode) => {
    setMode(nextMode);
    setIdentifier(nextMode === "faculty" ? "faculty.priya" : "student.meera");
    setPassword("demo123");
    setError("");
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const account = accounts.find(candidate => candidate.role === (mode === "faculty" ? "Faculty" : "Student") && candidate.id === identifier.trim() && candidate.password === password);
    if (!account) {
      setError(`That ${mode} ID or password is not valid. Use one of the pilot IDs listed below.`);
      return;
    }
    onLogin({ role: account.role, name: account.name, studentId: account.studentId, facultyId: account.id, authorizedSubjects: account.authorizedSubjects });
  };

  return <main className="login-shell"><section className="login-card"><div className="login-brand"><span className="brand-mark"><span /><span /></span><span><strong>StudyPulse</strong><small>AI student performance management</small></span></div><div className="login-heading"><span className="login-icon"><ShieldCheck size={20} /></span><p className="eyebrow">Institutional performance workspace</p><h1>Sign in to manage student performance</h1><p>Coordinate learning progress, support planning and AI-assisted academic review with role-appropriate access.</p></div><div className="login-tabs" role="tablist" aria-label="Login type"><button className={mode === "faculty" ? "login-tab-active" : ""} onClick={() => switchMode("faculty")} role="tab" aria-selected={mode === "faculty"}><GraduationCap size={16} /> Faculty login</button><button className={mode === "student" ? "login-tab-active" : ""} onClick={() => switchMode("student")} role="tab" aria-selected={mode === "student"}><BookOpen size={16} /> Student login</button></div><form onSubmit={submit} className="login-form"><label>{mode === "faculty" ? "Faculty ID" : "Student ID"}<input value={identifier} onChange={event => setIdentifier(event.target.value)} autoComplete="username" /></label><label>Password<input type="password" value={password} onChange={event => setPassword(event.target.value)} autoComplete="current-password" /></label>{error && <p className="login-error" role="alert">{error}</p>}<button className="primary-button login-submit" type="submit"><LockKeyhole size={16} /> Sign in</button></form><div className="demo-credentials"><strong>Pilot accounts · shared password demo123</strong><span>{available.map(account => account.id).join(" · ")}</span></div><p className="login-privacy"><ShieldCheck size={14} /> Faculty access is limited to the signed-in faculty member’s authorized subjects. Student access is limited to the signed-in student's own record.</p><small className="login-footnote">Pilot walkthrough only — authentication and server-side RBAC must be connected before production use.</small></section></main>;
}

function Router({ session, onLogout }: { session: Session; onLogout: () => void }) {
  return (
    <Switch>
      <Route path="/"><Home session={session} onLogout={onLogout} /></Route>
      <Route path="/overview"><Home session={session} onLogout={onLogout} /></Route>
      <Route path="/students"><Home session={session} onLogout={onLogout} /></Route>
      <Route path="/models"><Home session={session} onLogout={onLogout} /></Route>
      <Route path="/ai-guild"><Home session={session} onLogout={onLogout} /></Route>
      <Route path="/data-quality"><Home session={session} onLogout={onLogout} /></Route>
      <Route path="/reports"><Home session={session} onLogout={onLogout} /></Route>
      <Route path="/audit-log"><Home session={session} onLogout={onLogout} /></Route>
      <Route path="/settings"><Home session={session} onLogout={onLogout} /></Route>
      <Route path="/student"><Home session={session} onLogout={onLogout} /></Route>
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [session, setSession] = useState<Session | null>(() => {
    try { return JSON.parse(localStorage.getItem("studypulse:session") ?? "null") as Session | null; } catch { return null; }
  });
  const handleLogin = (nextSession: Session) => { localStorage.setItem("studypulse:session", JSON.stringify(nextSession)); setSession(nextSession); };
  const handleLogout = () => { localStorage.removeItem("studypulse:session"); setSession(null); };
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster />{session ? <Router session={session} onLogout={handleLogout} /> : <Login onLogin={handleLogin} />}</TooltipProvider></ThemeProvider></ErrorBoundary>;
}

export default App;
