import { useState, useMemo, useEffect } from "react";
import {
  Users, Building2, DollarSign, BarChart3, LayoutGrid, LogOut, Car, 
  ShieldCheck, Menu, X, Plus, Search, Moon, Sun, Download, Trash2, Edit3,
  Maximize2, Minimize2, Check
} from "lucide-react";

// 📦 Initial Mock Data
const INITIAL_EMPLOYEES = [
  { id: 1, name: "Jean Pierre", dept: "Engineering", role: "Senior Dev", salary: 450000, status: "Active" },
  { id: 2, name: "Marie Claire", dept: "HR", role: "HR Specialist", salary: 380000, status: "Active" },
  { id: 3, name: "David Habimana", dept: "Finance", role: "Accountant", salary: 420000, status: "On Leave" },
  { id: 4, name: "Alice Mukamana", dept: "Marketing", role: "Content Lead", salary: 350000, status: "Active" },
];

const INITIAL_DEPARTMENTS = [
  { id: 1, name: "Engineering", head: "Jean Pierre", employees: 12, budget: 5400000 },
  { id: 2, name: "HR", head: "Marie Claire", employees: 5, budget: 1900000 },
  { id: 3, name: "Finance", head: "David Habimana", employees: 4, budget: 1680000 },
  { id: 4, name: "Marketing", head: "Alice Mukamana", employees: 6, budget: 2100000 },
];

// ✅ HELPER FUNCTIONS - RWANDA PAYROLL CALCULATIONS
// 📐 Formula: NSSF=3%, PAYE=15% on (Gross-NSSF), Net=Gross-NSSF-PAYE

export const calculateSalary = (grossSalary) => {
  const nssf = grossSalary * 0.03;
  const taxable = grossSalary - nssf;
  const paye = taxable * 0.15;
  const net = grossSalary - nssf - paye;
  
  return {
    gross: grossSalary,
    nssf: Math.round(nssf),
    paye: Math.round(paye),
    net: Math.round(net),
    taxable: Math.round(taxable)
  };
};

export const calculatePayrollSummary = (employees) => {
  const activeEmployees = employees.filter(e => e.status === "Active");
  
  const totals = activeEmployees.reduce((acc, emp) => {
    const calc = calculateSalary(emp.salary);
    return {
      count: acc.count + 1,
      totalGross: acc.totalGross + calc.gross,
      totalNSSF: acc.totalNSSF + calc.nssf,
      totalPAYE: acc.totalPAYE + calc.paye,
      totalNet: acc.totalNet + calc.net
    };
  }, { count: 0, totalGross: 0, totalNSSF: 0, totalPAYE: 0, totalNet: 0 });
  
  return {
    ...totals,
    totalGross: Math.round(totals.totalGross),
    totalNSSF: Math.round(totals.totalNSSF),
    totalPAYE: Math.round(totals.totalPAYE),
    totalNet: Math.round(totals.totalNet)
  };
};

// 🔹 Login Component
function LoginPage({ onLogin, theme, setTheme }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 600));
    
    if (email && password.length >= 3) {
      onLogin({ 
        name: email.split("@")[0].split(".").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "), 
        role: email.includes("admin") ? "Administrator" : "Staff", 
        email 
      });
    }
    setLoading(false);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${theme === "light" ? "bg-gradient-to-br from-violet-100 via-purple-50 to-pink-100" : "bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900"}`}>
      
      <button 
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className={`fixed top-4 right-4 p-3 rounded-full transition-all shadow-lg hover:scale-110 ${theme === "light" ? "bg-white text-purple-600 hover:bg-purple-50" : "bg-gray-800 text-yellow-400 hover:bg-gray-700"}`}
      >
        {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
      </button>

      <div className={`w-full max-w-md ${theme === "light" ? "bg-white" : "bg-gray-800"} rounded-3xl shadow-2xl overflow-hidden border ${theme === "light" ? "border-purple-100" : "border-purple-700/50"} animate-fade-in`}>
        
        <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 p-8 text-center relative overflow-hidden">
          <div className="relative">
            <div className="flex justify-center mb-4">
              <div className="bg-white/25 p-4 rounded-2xl backdrop-blur-sm shadow-lg">
                <Car className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">SmartPark</h1>
            <p className="text-purple-100 text-sm mt-2 font-medium">Payroll Management System</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className={`block text-sm font-semibold mb-2 ${theme === "light" ? "text-gray-700" : "text-gray-200"}`}>Email Address</label>
            <input 
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className={`w-full px-4 py-3 rounded-xl border-2 focus:ring-4 focus:ring-purple-200 outline-none transition-all ${theme === "light" ? "bg-gray-50 border-gray-200 focus:border-purple-400 focus:bg-white" : "bg-gray-700 border-gray-600 focus:border-purple-500 focus:bg-gray-600 text-white placeholder-gray-400"}`}
            />
          </div>
          
          <div>
            <label className={`block text-sm font-semibold mb-2 ${theme === "light" ? "text-gray-700" : "text-gray-200"}`}>Password</label>
            <input 
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={`w-full px-4 py-3 rounded-xl border-2 focus:ring-4 focus:ring-purple-200 outline-none transition-all ${theme === "light" ? "bg-gray-50 border-gray-200 focus:border-purple-400 focus:bg-white" : "bg-gray-700 border-gray-600 focus:border-purple-500 focus:bg-gray-600 text-white placeholder-gray-400"}`}
            />
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 hover:from-purple-700 hover:via-pink-600 hover:to-rose-600 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
          >
            {loading ? (
              <><div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Signing in...</>
            ) : (
              <><ShieldCheck className="w-5 h-5" /> Sign In to Dashboard</>
            )}
          </button>
          
          <p className={`text-center text-xs ${theme === "light" ? "text-gray-500" : "text-gray-400"}`}>
            💡 Any email + password (3+ chars) works for demo
          </p>
        </form>

        <div className={`px-6 py-4 text-center text-xs border-t ${theme === "light" ? "border-gray-100 text-gray-500" : "border-gray-700 text-gray-400"}`}>
          <p>© 2026 SmartPark Rwanda • Secure & Compliant</p>
        </div>
      </div>
    </div>
  );
}

// 🔹 Reusable Modal
function Modal({ isOpen, onClose, title, children, theme }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in">
      <div className={`${theme === "light" ? "bg-white" : "bg-gray-800"} rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto border ${theme === "light" ? "border-purple-100" : "border-purple-700/50"} animate-slide-up`}>
        <div className={`flex justify-between items-center p-5 border-b ${theme === "light" ? "border-gray-100" : "border-gray-700"}`}>
          <h3 className={`text-lg font-bold ${theme === "light" ? "text-gray-800" : "text-gray-100"}`}>{title}</h3>
          <button onClick={onClose} className={`p-2 rounded-lg transition ${theme === "light" ? "hover:bg-gray-100 text-gray-400" : "hover:bg-gray-700 text-gray-400"}`}><X className="w-5 h-5" /></button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

// 🔹 Employee Form
function EmployeeForm({ employee, onSubmit, onCancel, departments, theme }) {
  const [formData, setFormData] = useState({ name: employee?.name || "", dept: employee?.dept || departments[0]?.name || "", role: employee?.role || "", salary: employee?.salary || "", status: employee?.status || "Active" });
  const handleSubmit = (e) => { e.preventDefault(); if (!formData.name || !formData.role || formData.salary <= 0) { alert("Fill all required fields"); return; } onSubmit({ ...formData, id: employee?.id || Date.now(), salary: Number(formData.salary) }); onCancel(); };
  const inputClass = `w-full px-4 py-2.5 border-2 rounded-xl focus:ring-4 focus:ring-purple-200 outline-none transition ${theme === "light" ? "bg-gray-50 border-gray-200 focus:border-purple-400" : "bg-gray-700 border-gray-600 focus:border-purple-500 text-white"}`;
  const labelClass = `block text-sm font-semibold mb-1.5 ${theme === "light" ? "text-gray-700" : "text-gray-200"}`;
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div><label className={labelClass}>Full Name *</label><input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className={inputClass} /></div>
      <div className="grid grid-cols-2 gap-3">
        <div><label className={labelClass}>Department</label><select value={formData.dept} onChange={e => setFormData({...formData, dept: e.target.value})} className={inputClass}>{departments.map(d => <option key={d.name} value={d.name}>{d.name}</option>)}</select></div>
        <div><label className={labelClass}>Role *</label><input required type="text" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className={inputClass} /></div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div><label className={labelClass}>Salary (RWF) *</label><input required type="number" min="0" value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} className={inputClass} /></div>
        <div><label className={labelClass}>Status</label><select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className={inputClass}><option>Active</option><option>On Leave</option><option>Terminated</option></select></div>
      </div>
      <div className="flex justify-end gap-3 pt-3"><button type="button" onClick={onCancel} className={`px-4 py-2.5 rounded-xl border-2 font-medium transition ${theme === "light" ? "hover:bg-gray-50 border-gray-200" : "hover:bg-gray-700 border-gray-600"}`}>Cancel</button><button type="submit" className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white rounded-xl font-medium transition shadow-md">{employee ? "Update" : "Add"} Employee</button></div>
    </form>
  );
}

// 🔹 Department Form
function DepartmentForm({ department, onSubmit, onCancel, theme }) {
  const [formData, setFormData] = useState({ name: department?.name || "", head: department?.head || "", budget: department?.budget || "" });
  const handleSubmit = (e) => { e.preventDefault(); if (!formData.name || !formData.head || formData.budget <= 0) { alert("Fill all fields"); return; } onSubmit({ ...formData, id: department?.id || Date.now(), budget: Number(formData.budget), employees: department?.employees || 0 }); onCancel(); };
  const inputClass = `w-full px-4 py-2.5 border-2 rounded-xl focus:ring-4 focus:ring-purple-200 outline-none ${theme === "light" ? "bg-gray-50 border-gray-200" : "bg-gray-700 border-gray-600 text-white"}`;
  const labelClass = `block text-sm font-semibold mb-1.5 ${theme === "light" ? "text-gray-700" : "text-gray-200"}`;
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div><label className={labelClass}>Department Name *</label><input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className={inputClass} /></div>
      <div><label className={labelClass}>Department Head *</label><input required type="text" value={formData.head} onChange={e => setFormData({...formData, head: e.target.value})} className={inputClass} /></div>
      <div><label className={labelClass}>Budget (RWF) *</label><input required type="number" min="0" value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})} className={inputClass} /></div>
      <div className="flex justify-end gap-3 pt-3"><button type="button" onClick={onCancel} className={`px-4 py-2.5 rounded-xl border-2 font-medium transition ${theme === "light" ? "hover:bg-gray-50 border-gray-200" : "hover:bg-gray-700 border-gray-600"}`}>Cancel</button><button type="submit" className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white rounded-xl font-medium transition shadow-md">{department ? "Update" : "Add"} Department</button></div>
    </form>
  );
}

// 🔹 Report Generator - WITH ACCURATE RWANDA PAYROLL CALCULATIONS
function ReportGenerator({ employees, theme }) {
  const [filterDept, setFilterDept] = useState("All"); 
  const [filterStatus, setFilterStatus] = useState("All");
  
  const filtered = employees.filter(e => 
    (filterDept === "All" || e.dept === filterDept) && 
    (filterStatus === "All" || e.status === filterStatus) &&
    e.status === "Active"
  );
  
  const summary = useMemo(() => {
    return calculatePayrollSummary(filtered);
  }, [filtered]);
  
  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <div className={`flex flex-col md:flex-row gap-4 justify-between items-start md:items-center p-5 rounded-2xl border ${theme === "light" ? "bg-white border-purple-100" : "bg-gray-800 border-purple-700/50"}`}>
        <h3 className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">📊 Payroll Summary</h3>
        <div className="flex gap-3 flex-wrap">
          <select value={filterDept} onChange={e => setFilterDept(e.target.value)} className={`px-4 py-2 border-2 rounded-xl ${theme === "light" ? "bg-white border-gray-200" : "bg-gray-700 border-gray-600 text-white"}`}>
            <option value="All">All Departments</option>
            {["Engineering", "HR", "Finance", "Marketing"].map(d => <option key={d}>{d}</option>)}
          </select>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className={`px-4 py-2 border-2 rounded-xl ${theme === "light" ? "bg-white border-gray-200" : "bg-gray-700 border-gray-600 text-white"}`}>
            <option value="All">All Status</option>
            <option>Active</option>
            <option>On Leave</option>
            <option>Terminated</option>
          </select>
          <button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition shadow-md">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Employees", value: summary.count, color: "purple" }, 
          { label: "Total Gross", value: `${summary.totalGross.toLocaleString()} RWF`, color: "pink" }, 
          { label: "Total Tax (PAYE)", value: `${summary.totalPAYE.toLocaleString()} RWF`, color: "rose" }, 
          { label: "Net Payroll", value: `${summary.totalNet.toLocaleString()} RWF`, color: "emerald" }
        ].map((s, i) => (
          <div key={i} className={`${theme === "light" ? `bg-${s.color}-50 border-${s.color}-100` : "bg-gray-800 border-purple-700/50"} p-5 rounded-2xl border-2`}>
            <p className={`text-sm ${theme === "light" ? "text-gray-500" : "text-gray-400"}`}>{s.label}</p>
            <p className={`text-xl font-bold bg-gradient-to-r from-${s.color}-600 to-${s.color}-400 bg-clip-text text-transparent`}>{s.value}</p>
          </div>
        ))}
      </div>
      
      {/* Detailed Table with Breakdown */}
      <div className={`${theme === "light" ? "bg-white border-purple-100" : "bg-gray-800 border-purple-700/50"} rounded-2xl border-2 overflow-hidden`}>
        <table className="w-full text-sm">
          <thead className={`${theme === "light" ? "bg-purple-50 border-purple-100" : "bg-gray-700 border-purple-700/50"} border-b`}>
            <tr>
              <th className="text-left py-3.5 px-5 font-semibold text-gray-500 uppercase text-xs tracking-wider">Name</th>
              <th className="text-left py-3.5 px-5 font-semibold text-gray-500 uppercase text-xs tracking-wider">Dept</th>
              <th className="text-right py-3.5 px-5 font-semibold text-gray-500 uppercase text-xs tracking-wider">Gross</th>
              <th className="text-right py-3.5 px-5 font-semibold text-gray-500 uppercase text-xs tracking-wider">NSSF (3%)</th>
              <th className="text-right py-3.5 px-5 font-semibold text-gray-500 uppercase text-xs tracking-wider">PAYE (15%)</th>
              <th className="text-right py-3.5 px-5 font-semibold text-gray-500 uppercase text-xs tracking-wider">Net Pay</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(e => {
              const calc = calculateSalary(e.salary);
              return (
                <tr key={e.id} className={`border-b ${theme === "light" ? "border-purple-50 hover:bg-purple-50/50" : "border-gray-700 hover:bg-gray-750"} transition`}>
                  <td className="py-3.5 px-5 font-medium">{e.name}</td>
                  <td className="py-3.5 px-5">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${theme === "light" ? "bg-gray-100 text-gray-700" : "bg-gray-700 text-gray-300"}`}>
                      {e.dept}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right font-mono">{calc.gross.toLocaleString()} RWF</td>
                  <td className="py-3.5 px-5 text-right font-mono text-rose-500">-{calc.nssf.toLocaleString()}</td>
                  <td className="py-3.5 px-5 text-right font-mono text-rose-500">-{calc.paye.toLocaleString()}</td>
                  <td className="py-3.5 px-5 text-right font-mono font-bold text-emerald-600">{calc.net.toLocaleString()} RWF</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {/* Calculation Legend */}
      <div className={`p-4 rounded-xl text-sm ${theme === "light" ? "bg-purple-50 border border-purple-100" : "bg-gray-800 border border-purple-700/50"}`}>
        <p className={`font-semibold mb-2 ${theme === "light" ? "text-purple-700" : "text-purple-400"}`}>📐 Calculation Formula (Rwanda):</p>
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-2 ${theme === "light" ? "text-gray-600" : "text-gray-300"}`}>
          <span>• NSSF: Gross × 3%</span>
          <span>• PAYE: (Gross - NSSF) × 15%</span>
          <span>• Net: Gross - NSSF - PAYE</span>
        </div>
      </div>
    </div>
  );
}

// 🔹 MAIN APP
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false); 
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("employee"); 
  const [theme, setTheme] = useState("light");
  const [density, setDensity] = useState("comfortable"); 
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES); 
  const [departments, setDepartments] = useState(INITIAL_DEPARTMENTS);
  const [showEmpModal, setShowEmpModal] = useState(false); 
  const [showDeptModal, setShowDeptModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => { 
    if (theme === "dark") document.documentElement.classList.add("dark"); 
    else document.documentElement.classList.remove("dark"); 
  }, [theme]);
  
  useEffect(() => { 
    const saved = localStorage.getItem("smartpark_user"); 
    if (saved) { 
      setUser(JSON.parse(saved)); 
      setIsAuthenticated(true); 
    } 
  }, []);

  const handleLogin = (userData) => { 
    setUser(userData); 
    setIsAuthenticated(true); 
    localStorage.setItem("smartpark_user", JSON.stringify(userData)); 
  };
  
  const handleLogout = () => { 
    setShowLogoutConfirm(true); 
  };
  
  const confirmLogout = () => {
    setUser(null); 
    setIsAuthenticated(false); 
    localStorage.removeItem("smartpark_user"); 
    setActiveTab("employee"); 
    setMobileMenuOpen(false);
    setShowLogoutConfirm(false);
  };
  
  const cancelLogout = () => setShowLogoutConfirm(false);

  const isCompact = density === "compact"; 
  const tablePadding = isCompact ? "py-2 px-4" : "py-3.5 px-5";
  const rowHeight = isCompact ? "h-12" : "h-16";
  const fontSize = isCompact ? "text-xs" : "text-sm";
  const cardClass = theme === "light" ? "bg-white border-2 border-purple-100" : "bg-gray-800 border-2 border-purple-700/50";
  const bgClass = theme === "light" ? "bg-gradient-to-br from-gray-50 to-purple-50/30 text-gray-800" : "bg-gradient-to-br from-gray-900 to-purple-900/20 text-gray-100";

  const handleEmpSubmit = (data) => { 
    setEmployees(prev => prev.find(e => e.id === data.id) ? prev.map(e => e.id === data.id ? data : e) : [...prev, data]); 
  };
  const handleDeptSubmit = (data) => { 
    setDepartments(prev => prev.find(d => d.id === data.id) ? prev.map(d => d.id === data.id ? data : d) : [...prev, data]); 
  };

  const navItems = [
    { id: "employee", label: "Employees", icon: Users }, 
    { id: "department", label: "Departments", icon: Building2 },
    { id: "salary", label: "Salary", icon: DollarSign },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "layout", label: "Settings", icon: LayoutGrid },
  ];

  const densityPreviewData = [
    { name: "Jean Pierre", dept: "Engineering", salary: "450,000 RWF" },
    { name: "Marie Claire", dept: "HR", salary: "380,000 RWF" },
  ];

  if (!isAuthenticated) return <LoginPage onLogin={handleLogin} theme={theme} setTheme={setTheme} />;

  return (
    <div className={`flex flex-col h-screen ${bgClass} transition-colors duration-300 font-sans`}>
      
      {/* 🔝 TOP HEADER */}
      <header className={`${cardClass} sticky top-0 z-40 px-4 lg:px-6 py-3 flex items-center justify-between shadow-sm`}>
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-2 rounded-xl shadow-md">
            <Car className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent hidden sm:block">SmartPark</h1>
        </div>

        <nav className="hidden lg:flex items-center gap-1 bg-gray-100/50 dark:bg-gray-700/50 p-1.5 rounded-2xl">
          {navItems.map((item) => (
            <button key={item.id} onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id 
                  ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md" 
                  : theme === "light" ? "text-gray-600 hover:bg-white hover:shadow-sm" : "text-gray-300 hover:bg-gray-700"
              }`}>
              <item.icon className="w-4 h-4" /> {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={() => setTheme(theme === "light" ? "dark" : "light")} className={`p-2.5 rounded-xl transition ${theme === "light" ? "hover:bg-gray-100 text-gray-600" : "hover:bg-gray-700 text-gray-300"}`}>
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
          
          <div className="relative group">
            <button className={`flex items-center gap-2 px-3 py-2 rounded-xl transition ${theme === "light" ? "hover:bg-gray-100" : "hover:bg-gray-700"}`}>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold">{user?.name?.charAt(0) || "U"}</div>
              <span className="hidden md:block text-sm font-medium">{user?.name}</span>
            </button>
            <div className={`absolute right-0 mt-2 w-48 ${theme === "light" ? "bg-white border border-purple-100" : "bg-gray-800 border border-purple-700/50"} rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50`}>
              <div className={`px-4 py-3 border-b ${theme === "light" ? "border-gray-100" : "border-gray-700"}`}>
                <p className={`font-medium ${theme === "light" ? "text-gray-800" : "text-gray-100"}`}>{user?.name}</p>
                <p className={`text-xs ${theme === "light" ? "text-gray-500" : "text-gray-400"}`}>{user?.role}</p>
              </div>
              <button onClick={handleLogout} className={`w-full flex items-center gap-2 px-4 py-3 text-left text-sm font-medium transition ${theme === "light" ? "hover:bg-red-50 text-red-600" : "hover:bg-red-900/30 text-red-400"}`}>
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className={`lg:hidden ${cardClass} border-t px-4 py-3 space-y-1 animate-fade-in`}>
          {navItems.map((item) => (
            <button key={item.id} onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-left font-medium transition ${
                activeTab === item.id ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white" : theme === "light" ? "hover:bg-gray-100" : "hover:bg-gray-700"
              }`}>
              <item.icon className="w-5 h-5" /> {item.label}
            </button>
          ))}
          <button onClick={handleLogout} className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-left font-medium transition ${theme === "light" ? "hover:bg-red-50 text-red-600" : "hover:bg-red-900/30 text-red-400"}`}>
            <LogOut className="w-5 h-5" /> Sign Out
          </button>
        </div>
      )}

      <main className="flex-1 overflow-auto p-4 lg:p-6">
        <div className="max-w-7xl mx-auto">
          {activeTab === "employee" && (
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-4">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Employees</h2>
                <button onClick={() => { setEditingItem(null); setShowEmpModal(true); }} className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 transition shadow-lg hover:shadow-xl">
                  <Plus className="w-4 h-4" /> Add Employee
                </button>
              </div>
              <div className={`${cardClass} rounded-2xl overflow-hidden`}>
                <table className="w-full text-sm">
                  <thead className={`${theme === "light" ? "bg-purple-50 border-purple-100" : "bg-gray-700 border-purple-700/50"} border-b`}>
                    <tr>
                      <th className={`text-left font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>Name</th>
                      <th className={`text-left font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>Dept</th>
                      <th className={`text-left font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>Role</th>
                      <th className={`text-left font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>Salary</th>
                      <th className={`text-left font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>Status</th>
                      <th className={`text-left font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map(emp => (
                      <tr key={emp.id} className={`border-b ${theme === "light" ? "border-purple-50 hover:bg-purple-50/50" : "border-gray-700 hover:bg-gray-750"} transition ${rowHeight}`}>
                        <td className={`font-medium ${tablePadding} ${fontSize}`}>{emp.name}</td>
                        <td className={`${tablePadding} ${fontSize}`}><span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${theme === "light" ? "bg-gray-100 text-gray-700" : "bg-gray-700 text-gray-300"}`}>{emp.dept}</span></td>
                        <td className={`${tablePadding} ${fontSize}`}>{emp.role}</td>
                        <td className={`${tablePadding} font-mono ${fontSize}`}>{emp.salary.toLocaleString()} RWF</td>
                        <td className={`${tablePadding} ${fontSize}`}><span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${emp.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{emp.status}</span></td>
                        <td className={tablePadding}>
                          <button onClick={() => { setEditingItem(emp); setShowEmpModal(true); }} className="text-purple-600 hover:text-purple-800 mr-3"><Edit3 className="w-4 h-4" /></button>
                          <button onClick={() => setEmployees(prev => prev.filter(e => e.id !== emp.id))} className="text-rose-500 hover:text-rose-700"><Trash2 className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {activeTab === "department" && (
            <div>
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Departments</h2>
                <button onClick={() => { setEditingItem(null); setShowDeptModal(true); }} className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 transition shadow-lg"><Plus className="w-4 h-4" /> Add</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {departments.map(dept => (
                  <div key={dept.id} className={`${cardClass} rounded-2xl p-5 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer`}>
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-bold text-lg">{dept.name}</h3>
                      <span className="text-sm bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-3 py-1 rounded-xl font-medium">{dept.employees} Staff</span>
                    </div>
                    <p className={`text-sm ${theme === "light" ? "text-gray-600" : "text-gray-300"} mb-1`}>👤 Head: <span className="font-medium">{dept.head}</span></p>
                    <p className="text-sm font-semibold mb-3">💰 Budget: {dept.budget.toLocaleString()} RWF</p>
                    <div className="flex gap-3 mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                      <button onClick={() => { setEditingItem(dept); setShowDeptModal(true); }} className="text-purple-600 hover:text-purple-800 font-medium text-sm">Edit</button>
                      <button onClick={() => setDepartments(prev => prev.filter(d => d.id !== dept.id))} className="text-rose-500 hover:text-rose-700 font-medium text-sm">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === "salary" && (
            <div>
              <h2 className="text-2xl font-bold mb-5 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Salary Processing</h2>
              <div className={`${cardClass} rounded-2xl overflow-hidden`}>
                <table className="w-full text-sm">
                  <thead className={`${theme === "light" ? "bg-purple-50 border-purple-100" : "bg-gray-700 border-purple-700/50"} border-b`}>
                    <tr>
                      <th className={`text-left font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>Employee</th>
                      <th className={`text-left font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>Gross</th>
                      <th className={`text-left font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>NSSF</th>
                      <th className={`text-left font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>PAYE</th>
                      <th className={`text-left font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>Net Pay</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.filter(e => e.status === "Active").map(emp => {
                      const calc = calculateSalary(emp.salary);
                      return (<tr key={emp.id} className={`border-b ${theme === "light" ? "border-purple-50" : "border-gray-700"} ${rowHeight}`}>
                        <td className={`font-medium ${tablePadding} ${fontSize}`}>{emp.name}</td>
                        <td className={`${tablePadding} font-mono ${fontSize}`}>{calc.gross.toLocaleString()}</td>
                        <td className={`${tablePadding} text-rose-500 font-mono ${fontSize}`}>-{calc.nssf.toLocaleString()}</td>
                        <td className={`${tablePadding} text-rose-500 font-mono ${fontSize}`}>-{calc.paye.toLocaleString()}</td>
                        <td className={`${tablePadding} font-bold text-emerald-600 font-mono ${fontSize}`}>{calc.net.toLocaleString()} RWF</td>
                      </tr>);
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {activeTab === "reports" && <ReportGenerator employees={employees} theme={theme} />}
          
          {activeTab === "layout" && (
            <div className="max-w-2xl mx-auto space-y-6">
              <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Settings</h2>
              
              {/* 🎨 Appearance */}
              <div className={`${cardClass} rounded-2xl p-6`}>
                <h3 className="text-lg font-bold mb-4">🎨 Appearance</h3>
                <div className="flex gap-4">
                  {["light", "dark"].map(t => (
                    <button key={t} onClick={() => setTheme(t)} className={`flex-1 py-3 px-4 rounded-xl border-2 transition flex items-center justify-center gap-2 capitalize font-medium ${theme === t ? "border-purple-500 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400" : "border-gray-200 dark:border-gray-600 hover:border-purple-300"}`}>
                      {t === "light" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />} {t}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* 📐 Table Density - WITH LIVE PREVIEW */}
              <div className={`${cardClass} rounded-2xl p-6`}>
                <h3 className="text-lg font-bold mb-4">📐 Table Density</h3>
                <p className={`text-sm mb-4 ${theme === "light" ? "text-gray-500" : "text-gray-400"}`}>
                  Hitamo uburyo imbonerahamwe (table) igaragara. "Comfortable" ifite umwanya munini, "Compact" yegeranye kugirango urebe byinshi.
                </p>
                
                <div className="flex gap-3 bg-gray-100 dark:bg-gray-700 p-1.5 rounded-xl mb-5">
                  {[
                    { id: "comfortable", label: "Comfortable", icon: Maximize2, desc: "Umwanya munini, byoroshye gusoma" },
                    { id: "compact", label: "Compact", icon: Minimize2, desc: "Byegeranye, byinshi bigaragara" }
                  ].map((opt) => (
                    <button 
                      key={opt.id} 
                      onClick={() => setDensity(opt.id)} 
                      className={`flex-1 py-3 px-4 rounded-lg transition font-medium flex flex-col items-center gap-1 ${
                        density === opt.id 
                          ? "bg-white dark:bg-gray-800 shadow-sm text-purple-700 dark:text-purple-400 border-2 border-purple-500" 
                          : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 border-2 border-transparent"
                      }`}
                    >
                      <opt.icon className={`w-5 h-5 ${density === opt.id ? "text-purple-600" : ""}`} />
                      <span className="text-sm">{opt.label}</span>
                      {density === opt.id && <Check className="w-4 h-4 text-emerald-500" />}
                    </button>
                  ))}
                </div>
                
                {/* LIVE PREVIEW */}
                <div className={`rounded-xl border-2 overflow-hidden ${theme === "light" ? "border-purple-200" : "border-purple-700"}`}>
                  <div className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider ${theme === "light" ? "bg-purple-50 text-purple-700" : "bg-gray-700 text-purple-300"}`}>
                    🔍 Live Preview - {density === "comfortable" ? "Comfortable Mode" : "Compact Mode"}
                  </div>
                  <table className="w-full">
                    <thead className={`${theme === "light" ? "bg-gray-50" : "bg-gray-700/50"}`}>
                      <tr className={`${theme === "light" ? "border-purple-100" : "border-purple-700"} border-b`}>
                        <th className={`text-left font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>Name</th>
                        <th className={`text-left font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>Department</th>
                        <th className={`text-right font-semibold text-gray-500 uppercase text-xs tracking-wider ${tablePadding}`}>Salary</th>
                      </tr>
                    </thead>
                    <tbody>
                      {densityPreviewData.map((row, idx) => (
                        <tr key={idx} className={`${theme === "light" ? "border-purple-50 hover:bg-purple-50/30" : "border-gray-700 hover:bg-gray-700/50"} border-b transition ${rowHeight}`}>
                          <td className={`${tablePadding} font-medium ${fontSize}`}>{row.name}</td>
                          <td className={`${tablePadding} ${fontSize}`}>
                            <span className={`px-2 py-0.5 rounded text-xs ${theme === "light" ? "bg-gray-100 text-gray-700" : "bg-gray-600 text-gray-200"}`}>
                              {row.dept}
                            </span>
                          </td>
                          <td className={`${tablePadding} text-right font-mono ${fontSize} font-semibold text-emerald-600`}>{row.salary}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className={`mt-4 flex items-center gap-2 text-xs ${theme === "light" ? "text-gray-500" : "text-gray-400"}`}>
                  <div className={`w-2 h-2 rounded-full ${density === "comfortable" ? "bg-emerald-500" : "bg-amber-500"}`}></div>
                  {density === "comfortable" 
                    ? "✅ Comfortable: Igice cy'imboneko (padding) kinini, byoroshye gusoma" 
                    : "⚡ Compact: Imbonerahamwe yegeranye, ureba abakozi benshi icyarimwe"}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* MODALS */}
      <Modal isOpen={showEmpModal} onClose={() => setShowEmpModal(false)} title={editingItem ? "Edit Employee" : "Add Employee"} theme={theme}>
        <EmployeeForm employee={editingItem} onSubmit={handleEmpSubmit} onCancel={() => setShowEmpModal(false)} departments={departments} theme={theme} />
      </Modal>
      <Modal isOpen={showDeptModal} onClose={() => setShowDeptModal(false)} title={editingItem ? "Edit Department" : "Add Department"} theme={theme}>
        <DepartmentForm department={editingItem} onSubmit={handleDeptSubmit} onCancel={() => setShowDeptModal(false)} theme={theme} />
      </Modal>
      
      {/* Logout Confirmation Modal */}
      <Modal isOpen={showLogoutConfirm} onClose={cancelLogout} title="Confirm Sign Out" theme={theme}>
        <div className="space-y-4">
          <p className={`${theme === "light" ? "text-gray-600" : "text-gray-300"}`}>
            Are you sure you want to sign out of your account?
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={cancelLogout} className={`px-4 py-2.5 rounded-xl border-2 font-medium transition ${theme === "light" ? "hover:bg-gray-50 border-gray-200" : "hover:bg-gray-700 border-gray-600"}`}>
              Cancel
            </button>
            <button onClick={confirmLogout} className="px-5 py-2.5 bg-gradient-to-r from-rose-500 to-red-500 hover:from-rose-600 hover:to-red-600 text-white rounded-xl font-medium transition shadow-md flex items-center gap-2">
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}