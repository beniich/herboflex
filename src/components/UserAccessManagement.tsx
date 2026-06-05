import React, { useState, useEffect } from "react";
import { 
  Search, 
  SlidersHorizontal, 
  Plus, 
  MoreHorizontal, 
  Check, 
  X, 
  AlertCircle, 
  XCircle, 
  CheckCircle2, 
  ChevronRight, 
  User, 
  ShieldCheck, 
  Activity, 
  Leaf, 
  Trash2, 
  Edit, 
  Sparkles,
  HelpCircle,
  LogOut,
  UserCheck,
  UserX,
  Lock,
  PlusCircle
} from "lucide-react";

interface AccessUser {
  id: string;
  name: string;
  role: "CISO" | "Admin" | "Viewer" | string;
  mfaStatus: "Enabled" | "Pending" | "Disabled";
  avatar: string;
  email: string;
}

interface Notification {
  id: string;
  message: string;
  type: "success" | "info" | "warn";
}

export default function UserAccessManagement() {
  // --- INGREDIENTS STATS & STATES ---
  const [users, setUsers] = useState<AccessUser[]>([
    { 
      id: "alice", 
      name: "Alice Johnson", 
      role: "CISO", 
      mfaStatus: "Enabled", 
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
      email: "a.johnson@herboferme.net"
    },
    { 
      id: "bob", 
      name: "Bob Smith", 
      role: "Admin", 
      mfaStatus: "Enabled", 
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
      email: "b.smith@herboferme.net"
    },
    { 
      id: "charlie", 
      name: "Charlie Davis", 
      role: "Viewer", 
      mfaStatus: "Pending", 
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80",
      email: "c.davis@herboferme.net"
    },
    { 
      id: "david", 
      name: "David Lee", 
      role: "Viewer", 
      mfaStatus: "Disabled", 
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
      email: "d.lee@socaudit.com"
    }
  ]);

  // Dynamic Permissions matrix state - clicking these cells toggles permissions!
  const [permissionsMatrix, setPermissionsMatrix] = useState({
    "Access Compliance Reports": { CISO: true, Admin: true, Viewer: false },
    "Manage IoT Devices": { CISO: true, Admin: true, Viewer: false },
    "View Audit Logs": { CISO: true, Admin: true, Viewer: false },
    "User Management": { CISO: true, Admin: true, Viewer: false },
    "System Configuration": { CISO: true, Admin: true, Viewer: false }
  });

  // Search & Mute filters
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Visual/Interactive states
  const [activeUserMenu, setActiveUserMenu] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  
  // Interactive Modals
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<AccessUser | null>(null);

  // Edit Modal internal values
  const [editName, setEditName] = useState("");
  const [editRole, setEditRole] = useState("Viewer");
  const [editMfaStatus, setEditMfaStatus] = useState<"Enabled" | "Pending" | "Disabled">("Enabled");
  const [editEmail, setEditEmail] = useState("");

  // Add Modal internal values
  const [addName, setAddName] = useState("");
  const [addRole, setAddRole] = useState("Viewer");
  const [addMfaStatus, setAddMfaStatus] = useState<"Enabled" | "Pending" | "Disabled">("Pending");
  const [addEmail, setAddEmail] = useState("");

  // Clean self-destruct toast notifications helper
  const triggerNotification = (message: string, type: Notification["type"] = "success") => {
    const id = Math.random().toString(36).substring(2, 9);
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 4500);
  };

  // --- HANDLERS ---
  const handleToggleMatrixCell = (permission: keyof typeof permissionsMatrix, role: "CISO" | "Admin" | "Viewer") => {
    setPermissionsMatrix((prev) => {
      const updatedPerm = { ...prev[permission] };
      updatedPerm[role] = !updatedPerm[role];
      
      const statusText = updatedPerm[role] ? "Accordée" : "Révoquée";
      triggerNotification(`Permission '${String(permission)}' ${statusText} pour le rôle [${role}]`, "info");

      return {
        ...prev,
        [permission]: updatedPerm
      };
    });
  };

  // Open Edit User modal
  const handleOpenEditModal = (user: AccessUser) => {
    setSelectedUser(user);
    setEditName(user.name);
    setEditRole(user.role);
    setEditMfaStatus(user.mfaStatus);
    setEditEmail(user.email);
    setIsEditModalOpen(true);
    setActiveUserMenu(null);
  };

  // Save modified user credentials
  const saveUserEdits = () => {
    if (!selectedUser) return;
    if (!editName.trim()) {
      triggerNotification("Le nom de l'utilisateur ne peut être vide.", "warn");
      return;
    }

    setUsers((prev) => 
      prev.map((u) => u.id === selectedUser.id 
        ? { ...u, name: editName, role: editRole, mfaStatus: editMfaStatus, email: editEmail }
        : u
      )
    );

    triggerNotification(`Compte de ${editName} mis à jour avec privilège : ${editRole}.`);
    setIsEditModalOpen(false);
    setSelectedUser(null);
  };

  // Add new artificial user structure
  const handleAddNewUser = () => {
    if (!addName.trim()) {
      triggerNotification("Veuillez saisir un nom valide pour le collaborateur", "warn");
      return;
    }

    const simpleId = addName.toLowerCase().replace(/\s+/g, "-") + "-" + Math.floor(Math.random() * 100);
    const mockAvatars = [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80"
    ];
    const pickedAvatar = mockAvatars[Math.floor(Math.random() * mockAvatars.length)];

    const newUser: AccessUser = {
      id: simpleId,
      name: addName,
      role: addRole,
      mfaStatus: addMfaStatus,
      avatar: pickedAvatar,
      email: addEmail ? addEmail : `${addName.toLowerCase().replace(/\s+/g, ".")}@herboferme.net`
    };

    setUsers((prev) => [...prev, newUser]);
    triggerNotification(`Nouvel utilisateur ${addName} ajouté sous le rôle ${addRole}.`);
    
    // Clear inputs
    setAddName("");
    setAddRole("Viewer");
    setAddMfaStatus("Pending");
    setAddEmail("");
    setIsAddModalOpen(false);
  };

  // Remove staff access credentials
  const deleteUserProfile = (userId: string, userName: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    triggerNotification(`Accès logique de ${userName} révoqué définitivement.`, "warn");
    setActiveUserMenu(null);
  };

  // Live filter computation
  const filteredUsers = users.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          u.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          u.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRole = roleFilter === "All" || u.role === roleFilter;
    const matchesStatus = statusFilter === "All" || u.mfaStatus === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div 
      className="w-full text-slate-100 font-sans rounded-3xl overflow-hidden shadow-2xl relative border border-slate-900"
      id="rbac-interactive-workspace"
    >
      
      {/* Toast Notification HUD Overlay */}
      <div className="absolute top-4 right-4 flex flex-col gap-2.5 z-55 max-w-sm pointer-events-none">
        {notifications.map((n) => (
          <div 
            key={n.id} 
            className={`pointer-events-auto p-4 rounded-xl border shadow-xl flex items-center gap-3 animate-slide-in duration-300 ${
              n.type === "warn" 
                ? "bg-rose-950/90 border-rose-500/45 text-rose-200" 
                : n.type === "info" 
                  ? "bg-indigo-950/90 border-indigo-505/45 text-indigo-200"
                  : "bg-emerald-950/90 border-emerald-505/45 text-emerald-200"
            }`}
          >
            {n.type === "warn" ? (
              <XCircle className="w-5 h-5 text-rose-450 shrink-0" />
            ) : n.type === "info" ? (
              <Sparkles className="w-5 h-5 text-indigo-400 shrink-0 animate-pulse" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            )}
            <span className="text-[11.5px] font-bold tracking-wide font-sans">{n.message}</span>
          </div>
        ))}
      </div>

      {/* --- UPPER SLATE BANNER: HEADERS --- */}
      <div className="bg-[#0c1a24] p-6.5 border-b border-[#142938]">
        <div className="flex flex-col gap-1 select-none">
          {/* Breadcrumbs matching image exactly */}
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 tracking-wide">
            <span className="hover:text-white cursor-pointer transition">Admin</span>
            <ChevronRight className="w-3 h-3 text-slate-500" />
            <span className="text-slate-350">User Access</span>
          </div>
          <h2 className="text-3xl font-black text-white tracking-tight leading-normal mt-1.5">
            RBAC & User Access Management
          </h2>
        </div>
      </div>

      {/* --- MAIN BODY: SAGE GREEN BACKDROP CONTAINER --- */}
      <div 
        className="w-full p-7.5 lg:p-10 relative overflow-hidden flex flex-col gap-7"
        style={{
          // Matches the soft sage green botanical colors of screenshot
          backgroundColor: "#96ab9c",
          backgroundImage: "linear-gradient(to bottom, #96ab9c, #8ca092)"
        }}
      >
        
        {/* Subliminal organic floral/leaf SVG outlines dynamically floating in corners */}
        <div className="absolute top-10 right-10 opacity-15 pointer-events-none select-none text-teal-900">
          <svg width="240" height="240" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
            {/* Elegant botanical branches */}
            <path d="M50,90 Q50,40 80,10" />
            <path d="M50,70 Q65,65 72,52" />
            <path d="M50,55 Q62,48 68,34" />
            <path d="M50,40 Q58,32 63,20" />
            {/* Leaves details */}
            <path d="M80,10 Q85,15 80,22 Q75,15 80,10 Z" fill="currentColor" fillOpacity="0.05" />
            <path d="M72,52 Q78,55 75,62 Q69,57 72,52 Z" fill="currentColor" fillOpacity="0.05" />
            <path d="M68,34 Q75,36 71,43 Q65,39 68,34 Z" fill="currentColor" fillOpacity="0.05" />
            <path d="M63,20 Q69,22 66,28 Q60,25 63,20 Z" fill="currentColor" fillOpacity="0.05" />
          </svg>
        </div>

        <div className="absolute bottom-10 left-6 opacity-15 pointer-events-none select-none text-emerald-950">
          <svg width="280" height="280" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
            <path d="M30,95 Q40,50 10,15" />
            <path d="M30,75 Q20,68 15,55" />
            <path d="M30,55 Q18,48 13,32" />
            <path d="M15,55 Q10,58 12,65 Q18,60 15,55 Z" fill="currentColor" fillOpacity="0.05" />
            <path d="M13,32 Q6,35 9,41 Q15,36 13,32 Z" fill="currentColor" fillOpacity="0.05" />
          </svg>
        </div>

        {/* --- DYNAMIC SUB-HEADER: CONTROLS & FILTER GRID --- */}
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between z-10">
          
          {/* Filters array layout matching search screenshot */}
          <div className="flex flex-wrap gap-2.5 items-center flex-1 max-w-3xl">
            
            {/* Search Input */}
            <div className="relative flex-1 min-w-[200px]">
              <span className="absolute inset-y-0 left-3.5 flex items-center text-emerald-950/70">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search Users"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-emerald-900/12 backdrop-blur-md border border-emerald-950/20 text-emerald-950 placeholder-emerald-950/65 font-bold px-4 py-2.5 pl-10.5 rounded-xl outline-none focus:border-emerald-950/45 focus:bg-white/10 transition-all text-xs"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")} 
                  className="absolute right-3.5 top-3 text-emerald-950/50 hover:text-emerald-950 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Filter by Role select */}
            <div className="relative">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="bg-emerald-900/12 backdrop-blur-md border border-emerald-950/20 text-emerald-950 font-bold px-4.5 py-2.5 pr-8 rounded-xl outline-none cursor-pointer appearance-none text-xs hover:bg-white/10 transition-colors"
              >
                <option value="All" className="bg-[#8ca092] text-slate-900">Filter by Role</option>
                <option value="CISO" className="bg-[#8ca092] text-slate-900">CISO</option>
                <option value="Admin" className="bg-[#8ca092] text-slate-900">Admin</option>
                <option value="Viewer" className="bg-[#8ca092] text-slate-900">Viewer</option>
              </select>
              <div className="absolute right-3.5 top-3.5 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-emerald-950 w-0 h-0" />
            </div>

            {/* Status select */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-emerald-900/12 backdrop-blur-md border border-emerald-950/20 text-emerald-950 font-bold px-4.5 py-2.5 pr-8 rounded-xl outline-none cursor-pointer appearance-none text-xs hover:bg-white/10 transition-colors"
              >
                <option value="All" className="bg-[#8ca092] text-slate-900">Status</option>
                <option value="Enabled" className="bg-[#8ca092] text-slate-900 font-semibold">Enabled</option>
                <option value="Pending" className="bg-[#8ca092] text-slate-900 font-semibold">Pending</option>
                <option value="Disabled" className="bg-[#8ca092] text-slate-900 font-semibold">Disabled</option>
              </select>
              <div className="absolute right-3.5 top-3.5 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-emerald-950 w-0 h-0" />
            </div>

            {/* Quick configurations icon button */}
            <button 
              onClick={() => {
                setRoleFilter("All");
                setStatusFilter("All");
                setSearchQuery("");
                triggerNotification("Filtres d'accès réinitialisés.");
              }}
              className="p-2.5 bg-emerald-900/12 backdrop-blur-md border border-emerald-950/20 text-emerald-950 hover:bg-white/15 rounded-xl cursor-pointer transition-colors"
              title="Reset Filters"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

          </div>

          {/* Add actions button */}
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="px-5 py-2.5 bg-[#829989] hover:bg-[#748a7b] border border-emerald-950/25 text-emerald-990 hover:text-white font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all shadow shadow-emerald-900/15 cursor-pointer flex items-center gap-2"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add Table</span>
          </button>

        </div>

        {/* --- GRID LABELS (User, Assigned Role, MFA Status) --- */}
        <div className="grid grid-cols-12 px-6 py-1 select-none text-[11px] font-black text-emerald-950/80 uppercase tracking-widest z-10">
          <div className="col-span-5 sm:col-span-6 pl-14">User</div>
          <div className="col-span-3 sm:col-span-2 text-left">Assigned Role</div>
          <div className="col-span-4 text-left">MFA Status</div>
        </div>

        {/* --- REPERTOIRE STAFF FLOW (CARDS COUTUMIER WITH GLOWING EMERALD BULK) --- */}
        <div className="flex flex-col gap-4.5 z-10 relative">
          
          {filteredUsers.length === 0 ? (
            <div className="w-full py-16 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center text-emerald-950 shadow-inner">
              <UserCheck className="w-10 h-10 opacity-30 shrink-0 mb-2 animate-bounce" />
              <p className="font-extrabold text-sm uppercase tracking-wide">Aucun utilisateur correspondant à vos filtres</p>
              <button 
                onClick={() => { setRoleFilter("All"); setStatusFilter("All"); setSearchQuery(""); }} 
                className="mt-3 text-xs underline font-bold hover:text-white"
              >
                Tout réinitialiser
              </button>
            </div>
          ) : (
            filteredUsers.map((item) => {
              
              // Dynamic MFA Badge configuration
              let mfaBadgeColor = "";
              let mfaDotColor = "";
              let MfaIcon = Check;
              
              if (item.mfaStatus === "Enabled") {
                mfaBadgeColor = "bg-emerald-900/10 text-emerald-900 border-emerald-950/15";
                mfaDotColor = "bg-emerald-600 shadow-[0_0_8px_rgba(5,150,105,0.4)]";
                MfaIcon = CheckCircle2;
              } else if (item.mfaStatus === "Pending") {
                mfaBadgeColor = "bg-amber-900/10 text-amber-900 border-amber-950/15 animate-pulse";
                mfaDotColor = "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]";
                MfaIcon = AlertCircle;
              } else {
                mfaBadgeColor = "bg-rose-955/10 text-rose-900 border-rose-950/15";
                mfaDotColor = "bg-rose-600 shadow-[0_0_8px_rgba(220,38,38,0.4)]";
                MfaIcon = XCircle;
              }

              return (
                <div 
                  key={item.id}
                  className="grid grid-cols-12 items-center px-6 py-4.5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:border-emerald-300/40 hover:bg-white/15 transition-all duration-300 relative group"
                  style={{
                    // Pixel perfect neon neon green shadow replicating screenshot Row Glow
                    boxShadow: "0 4px 20px -2px rgba(16, 185, 129, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.12)"
                  }}
                >
                  {/* Absolute outer overlay neon highlight line under each card */}
                  <div className="absolute inset-x-0 bottom-0 h-[3px] rounded-b-2xl bg-gradient-to-r from-emerald-400/0 via-emerald-400/35 to-emerald-400/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* USER COLUMN */}
                  <div className="col-span-5 sm:col-span-6 flex items-center gap-4.5 truncate pr-2">
                    <img 
                      src={item.avatar} 
                      alt={item.name} 
                      className="w-11 h-11 rounded-full border-2 border-white/25 object-cover shadow-md shrink-0 select-none bg-emerald-850"
                      referrerPolicy="no-referrer"
                    />
                    <div className="truncate text-left">
                      <span className="text-sm font-extrabold text-emerald-995 tracking-wide block truncate">
                        {item.name}
                      </span>
                      <span className="text-[10.5px] font-bold text-emerald-950/65 font-mono mt-0.5 block truncate">
                        {item.email}
                      </span>
                    </div>
                  </div>

                  {/* ASSIGNED ROLE COLUMN */}
                  <div className="col-span-3 sm:col-span-2 text-left">
                    <span className="text-[10.5px] font-black tracking-wider uppercase bg-[#1d3528]/12 border border-[#1d3528]/15 text-emerald-950 px-2.5 py-0.5 rounded-lg select-all">
                      {item.role}
                    </span>
                  </div>

                  {/* MFA STATUS & ACTIONS COLUMNS */}
                  <div className="col-span-4 flex items-center justify-between gap-2.5">
                    
                    {/* MFA Pill Match precisely screenshot */}
                    <div className={`px-3.5 py-1.5 rounded-full border font-bold text-xs flex items-center gap-2 select-none ${mfaBadgeColor}`}>
                      <MfaIcon className="w-4 h-4 shrink-0" />
                      <span>{item.mfaStatus}</span>
                    </div>

                    {/* Action buttons list */}
                    <div className="flex items-center gap-1.5 relative">
                      
                      <button 
                        onClick={() => handleOpenEditModal(item)}
                        className="px-3.5 py-1.5 border border-emerald-950/20 hover:border-emerald-950/45 hover:bg-white/10 text-emerald-950 text-xs font-black rounded-lg transition"
                      >
                        Edit
                      </button>

                      <button 
                        onClick={() => setActiveUserMenu(activeUserMenu === item.id ? null : item.id)}
                        className="p-1.5 hover:bg-white/15 text-emerald-950 rounded-lg transition"
                      >
                        <MoreHorizontal className="w-5 h-5" />
                      </button>

                      {/* Floating dropdown menu for user row action trigger */}
                      {activeUserMenu === item.id && (
                        <>
                          {/* Close blanket layer */}
                          <div 
                            className="fixed inset-0 z-40 cursor-default" 
                            onClick={() => setActiveUserMenu(null)}
                          />
                          <div className="absolute right-0 top-9 w-48 rounded-xl bg-slate-950 border border-slate-900 border-teal-500/15 p-2 z-50 shadow-2xl flex flex-col gap-1 text-slate-300">
                            <span className="text-[9px] font-mono uppercase text-slate-500 tracking-wider p-2 border-b border-slate-900 select-none">Quick Actions</span>
                            
                            {/* Toggle MFA status */}
                            <button
                              onClick={() => {
                                setUsers((prev) => 
                                  prev.map((u) => u.id === item.id 
                                    ? { ...u, mfaStatus: u.mfaStatus === "Enabled" ? "Disabled" : "Enabled" } 
                                    : u
                                  )
                                );
                                triggerNotification(`MFA d'accès basculé pour ${item.name}.`);
                                setActiveUserMenu(null);
                              }}
                              className="w-full text-left p-2 hover:bg-white/5 rounded-lg text-[11px] font-bold flex items-center gap-2 transition"
                            >
                              <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                              <span>Bascule MFA</span>
                            </button>

                            {/* Promotes quickly */}
                            {item.role !== "CISO" && (
                              <button
                                onClick={() => {
                                  setUsers((prev) => 
                                    prev.map((u) => u.id === item.id ? { ...u, role: "CISO" } : u)
                                  );
                                  triggerNotification(`${item.name} a été promu au grade de CISO.`);
                                  setActiveUserMenu(null);
                                }}
                                className="w-full text-left p-2 hover:bg-white/5 rounded-lg text-[11px] font-bold flex items-center gap-2 transition text-indigo-300"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>Promouvoir CISO</span>
                              </button>
                            )}

                            {/* Revoke entry */}
                            <button
                              onClick={() => deleteUserProfile(item.id, item.name)}
                              className="w-full text-left p-2 hover:bg-rose-950/20 text-rose-300 rounded-lg text-[11px] font-bold flex items-center gap-2 transition"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Révoquer Accès</span>
                            </button>

                          </div>
                        </>
                      )}

                    </div>

                  </div>

                </div>
              );
            })
          )}

        </div>

        {/* --- PERMISSIONS MATRIX SECTION --- */}
        <div 
          className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 flex flex-col gap-4 shadow-xl z-10"
          style={{
            boxShadow: "0 4px 20px -2px rgba(16, 185, 129, 0.12)"
          }}
        >
          {/* Header titles */}
          <div className="flex justify-between items-start select-none">
            <div className="flex flex-col">
              <h3 className="text-lg font-black text-emerald-995 tracking-wide">
                Permissions Matrix
              </h3>
              <p className="text-[11px] font-bold text-emerald-950/65 mt-0.5 max-w-xl">
                Suivi des règles d'attribution des droits d’accès. Cliquez sur les cellules pour accorder ou révoquer les privilèges de rôles.
              </p>
            </div>
            
            {/* Regulatory badge */}
            <div className="bg-emerald-950/10 border border-emerald-950/15 p-1.5 px-3 rounded-xl text-[9px] font-mono text-emerald-950 font-black tracking-widest uppercase">
              RBAC SOC-2 COMPLIANT
            </div>
          </div>

          {/* Interactive Matrix Table */}
          <div className="overflow-x-auto rounded-xl border border-emerald-950/15 bg-white/5">
            <table className="w-full text-left text-xs leading-normal font-sans text-emerald-995">
              <thead>
                {/* Headers column matching picture */}
                <tr className="border-b border-emerald-950/15 bg-emerald-950/10 text-emerald-950/80 font-black text-[10px] uppercase font-mono tracking-widest">
                  <th className="py-3 px-4 font-mono">Permission</th>
                  <th className="py-3 px-3 text-center font-mono">CISO</th>
                  <th className="py-3 px-3 text-center font-mono">Admin</th>
                  <th className="py-3 px-3 text-center font-mono">Viewer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-950/10 font-bold text-slate-800">
                {(Object.keys(permissionsMatrix) as Array<keyof typeof permissionsMatrix>).map((permName) => {
                  const roles = permissionsMatrix[permName];
                  return (
                    <tr 
                      key={permName} 
                      className="hover:bg-white/10 transition-colors"
                    >
                      {/* Action Title */}
                      <td className="py-3 pb-3 px-4 text-emerald-995 font-extrabold text-[12px] truncate max-w-[200px]" title={permName}>
                        {permName}
                      </td>

                      {/* CISO Checkbox Cell */}
                      <td className="py-3 text-center">
                        <button 
                          onClick={() => handleToggleMatrixCell(permName, "CISO")}
                          className="mx-auto block p-1.5 hover:bg-emerald-950/10 rounded-full transition cursor-pointer"
                          title={`Bascule permission '${String(permName)}' pour CISO`}
                        >
                          {roles.CISO ? (
                            <CheckCircle2 className="w-5.5 h-5.5 text-emerald-700 fill-emerald-100" />
                          ) : (
                            <XCircle className="w-5.5 h-5.5 text-rose-700 fill-rose-100" />
                          )}
                        </button>
                      </td>

                      {/* Admin Checkbox Cell */}
                      <td className="py-3 text-center">
                        <button 
                          onClick={() => handleToggleMatrixCell(permName, "Admin")}
                          className="mx-auto block p-1.5 hover:bg-emerald-950/10 rounded-full transition cursor-pointer"
                          title={`Bascule permission '${String(permName)}' pour Admin`}
                        >
                          {roles.Admin ? (
                            <CheckCircle2 className="w-5.5 h-5.5 text-emerald-700 fill-emerald-100" />
                          ) : (
                            <XCircle className="w-5.5 h-5.5 text-rose-700 fill-rose-100" />
                          )}
                        </button>
                      </td>

                      {/* Viewer Checkbox Cell */}
                      <td className="py-3 text-center">
                        <button 
                          onClick={() => handleToggleMatrixCell(permName, "Viewer")}
                          className="mx-auto block p-1.5 hover:bg-emerald-950/10 rounded-full transition cursor-pointer"
                          title={`Bascule permission '${String(permName)}' pour Viewer`}
                        >
                          {roles.Viewer ? (
                            <CheckCircle2 className="w-5.5 h-5.5 text-emerald-700 fill-emerald-100" />
                          ) : (
                            <XCircle className="w-5.5 h-5.5 text-rose-700 fill-rose-100" />
                          )}
                        </button>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* --- REUSABLE MODALS FOR PRECISIVE INTERACTION --- */}

      {/* MODAL 1: EDIT STAFF USER DETAILS */}
      {isEditModalOpen && selectedUser && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-950 border border-slate-900 border-teal-500/20 p-6 rounded-2xl shadow-2xl relative flex flex-col gap-4 text-slate-100">
            {/* Dynamic header */}
            <div className="flex justify-between items-center border-b border-slate-900 pb-3">
              <div className="flex items-center gap-2">
                <Edit className="w-4 h-4 text-teal-400" />
                <span className="text-sm font-bold uppercase tracking-wider font-mono">Modif Collaborateur</span>
              </div>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="text-slate-400 hover:text-white hover:bg-slate-900 p-1.5 rounded-lg transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex justify-center mb-1">
                <img 
                  src={selectedUser.avatar} 
                  alt="" 
                  className="w-16 h-16 rounded-full border-2 border-teal-400 shadow-lg object-cover bg-emerald-850"
                  referrerPolicy="no-referrer"
                />
              </div>

              <label className="flex flex-col gap-1.5 text-xs text-slate-400 font-mono font-semibold">
                Nom Complet :
                <input 
                  type="text" 
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="bg-slate-900 text-white border border-slate-800 focus:border-teal-400 rounded-xl p-2.5 outline-none font-bold font-sans text-xs"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs text-slate-400 font-mono font-semibold">
                Email Professionnel :
                <input 
                  type="email" 
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="bg-slate-900 text-white border border-slate-800 focus:border-teal-400 rounded-xl p-2.5 outline-none font-sans text-xs"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5 text-xs text-slate-400 font-mono font-semibold">
                  Rôle Habilité :
                  <select
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value)}
                    className="bg-slate-900 text-white border border-slate-800 focus:border-teal-400 rounded-xl p-2.5 outline-none cursor-pointer text-xs"
                  >
                    <option value="CISO">CISO</option>
                    <option value="Admin">Admin</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 text-xs text-slate-400 font-mono font-semibold">
                  Statut MFA :
                  <select
                    value={editMfaStatus}
                    onChange={(e) => setEditMfaStatus(e.target.value as any)}
                    className="bg-slate-900 text-white border border-slate-800 focus:border-teal-400 rounded-xl p-2.5 outline-none cursor-pointer text-xs"
                  >
                    <option value="Enabled">Enabled</option>
                    <option value="Pending">Pending</option>
                    <option value="Disabled">Disabled</option>
                  </select>
                </label>
              </div>
            </div>

            {/* Actions footer */}
            <div className="flex gap-2.5 justify-end mt-2 pt-3 border-t border-slate-900">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 hover:bg-slate-900 rounded-xl font-bold text-xs"
              >
                Annuler
              </button>
              <button
                onClick={saveUserEdits}
                className="px-5 py-2 bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-550 hover:to-indigo-550 text-white rounded-xl font-bold text-xs shadow-md shadow-teal-500/10 cursor-pointer"
              >
                Appliquer modifications
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: ADD NEW DYNAMIC MEMBER COLUMN */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-950 border border-slate-900 border-teal-500/20 p-6 rounded-2xl shadow-2xl relative flex flex-col gap-4 text-slate-100 animate-slide-in">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-slate-900 pb-3">
              <div className="flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-teal-400" />
                <span className="text-sm font-bold uppercase tracking-wider font-mono">Ajouter collaborateur</span>
              </div>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-white hover:bg-slate-900 p-1.5 rounded-lg transition animate-pulse"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <label className="flex flex-col gap-1.5 text-xs text-slate-400 font-mono font-semibold">
                Nom complet :
                <input 
                  type="text" 
                  placeholder="Ex : Arthur Martin"
                  value={addName}
                  onChange={(e) => setAddName(e.target.value)}
                  className="bg-slate-900 text-white border border-slate-800 focus:border-teal-400 rounded-xl p-2.5 outline-none font-bold text-xs placeholder:text-slate-500"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs text-slate-400 font-mono font-semibold">
                Adresse Email (optionnelle, sinon générée) :
                <input 
                  type="email" 
                  placeholder="Ex : a.martin@herboferme.net"
                  value={addEmail}
                  onChange={(e) => setAddEmail(e.target.value)}
                  className="bg-slate-900 text-white border border-slate-800 focus:border-teal-400 rounded-xl p-2.5 outline-none font-sans text-xs placeholder:text-slate-550"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5 text-xs text-slate-400 font-mono font-semibold">
                  Rôle Habilité :
                  <select
                    value={addRole}
                    onChange={(e) => setAddRole(e.target.value)}
                    className="bg-slate-900 text-white border border-slate-800 focus:border-teal-400 rounded-xl p-2.5 outline-none cursor-pointer text-xs"
                  >
                    <option value="CISO">CISO</option>
                    <option value="Admin">Admin</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 text-xs text-slate-400 font-mono font-semibold">
                  Statut MFA Initial :
                  <select
                    value={addMfaStatus}
                    onChange={(e) => setAddMfaStatus(e.target.value as any)}
                    className="bg-slate-900 text-white border border-slate-800 focus:border-teal-400 rounded-xl p-2.5 outline-none cursor-pointer text-xs"
                  >
                    <option value="Enabled">Enabled</option>
                    <option value="Pending">Pending</option>
                    <option value="Disabled">Disabled</option>
                  </select>
                </label>
              </div>
            </div>

            {/* Actions footer */}
            <div className="flex gap-2.5 justify-end mt-2 pt-3 border-t border-slate-900">
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 hover:bg-slate-900 rounded-xl font-bold text-xs"
              >
                Annuler
              </button>
              <button
                onClick={handleAddNewUser}
                className="px-5 py-2 bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-550 hover:to-indigo-550 text-white rounded-xl font-bold text-xs shadow-md shadow-teal-500/10 cursor-pointer"
              >
                Enregistrer Collaborateur
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
