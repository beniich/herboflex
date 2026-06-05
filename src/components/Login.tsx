import React, { useState } from "react";
import { Lock, Mail, ShieldAlert, KeyRound, ArrowRight, CornerDownRight, CheckCircle } from "lucide-react";
import { googleSignIn } from "../lib/firebaseAuth";

interface LoginProps {
  onLoginSuccess: (session: any, requireMFA: boolean) => void;
  // State from parent to support unified actions
  isLoading: boolean;
}

export default function Login({ onLoginSuccess, isLoading }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<string | null>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    setFormError(null);
    setSuccessInfo(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setSuccessInfo("Authentification Google réussie ! Accès Gmail accordé.");
        const googleSession = {
          email: result.user.email,
          role: "CISO" as const,
          mfaVerified: true,
          googleToken: result.accessToken,
          failedAttempts: 0,
          lockoutUntil: 0
        };
        setTimeout(() => {
          onLoginSuccess(googleSession, false);
        }, 1000);
      }
    } catch (err: any) {
      console.error(err);
      setFormError(err.message || "Échec de l'authentification Google.");
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSuccessInfo(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        setFormError(data.error || "Échec d'authentification.");
        return;
      }

      setSuccessInfo(data.requireMFA ? "Identifiants CISO approuvés. Double-authentification (MFA) requise..." : "Connexion opérateur approuvée.");
      
      setTimeout(() => {
        onLoginSuccess(data.session, data.requireMFA);
      }, 1000);

    } catch (err) {
      setFormError("Impossible de contacter le serveur d'authentification.");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#010803] p-4 select-none relative overflow-hidden grid-bg" id="auth-login-screen">
      {/* Abstract structural glowing circles representing safe orbit */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[140px] top-1/4 left-1/4 pointer-events-none animate-float" />
      <div className="absolute w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-[140px] bottom-1/4 right-1/4 pointer-events-none" />

      {/* Login Box */}
      <div className="w-full max-w-md glass-card rounded-3xl p-8 shrink-0 z-10 shadow-2xl relative">
        
        {/* Brand visual header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 mb-3.5">
            <KeyRound className="w-6.5 h-6.5 text-slate-950 font-bold" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Herboferme</h2>
          <p className="text-xs text-emerald-300/70 mt-1 max-w-[280px] font-semibold">Portail de surveillance cyber-gouvernée réglementé par la norme ISO-27001 & SOC-2</p>
        </div>

        {/* Informative credentials hints box */}
        <div className="bg-emerald-950/40 border border-emerald-900/60 rounded-2xl p-4 mb-6 text-[11px] leading-relaxed">
          <p className="font-mono text-emerald-450 font-extrabold uppercase tracking-wider mb-2">Comptes d'Audit autorisés :</p>
          <div className="flex flex-col gap-2 text-emerald-300 hover:text-white transition duration-200 font-mono font-bold">
            <div className="flex items-start gap-1">
              <CornerDownRight className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-400" />
              <span>CISO: <span className="text-white">ciso@herboferme.com</span> / CisoPassword123#</span>
            </div>
            <div className="flex items-start gap-1">
              <CornerDownRight className="w-3.5 h-3.5 shrink-0 mt-0.5 text-blue-400" />
              <span>Opérateur: <span className="text-white">operator@herboferme.com</span> / OperatorInfo456#</span>
            </div>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-mono text-emerald-400/80 font-bold uppercase tracking-wider">Identifiant E-mail professionnel</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-4 h-4 text-emerald-500/60" />
              <input
                type="email"
                placeholder="Ex: nom@herboferme.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-emerald-950/40 border border-emerald-900/60 hover:border-emerald-500/40 focus:border-emerald-405 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-emerald-700/60 focus:outline-none transition font-semibold"
                required
                id="login-email-input"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-mono text-emerald-400/80 font-bold uppercase tracking-wider">Mot de passe d'accréditation</label>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-4 h-4 text-emerald-500/60" />
              <input
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-emerald-950/40 border border-emerald-900/60 hover:border-emerald-500/40 focus:border-emerald-405 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-emerald-700/60 focus:outline-none transition"
                required
                id="login-password-input"
              />
            </div>
          </div>

          {/* Feedback alerts */}
          {formError && (
            <div className="mt-1 p-3 rounded-xl bg-rose-950/40 border border-rose-900/50 text-rose-300 text-[11px] font-semibold leading-relaxed flex items-start gap-2 animate-shake">
              <ShieldAlert className="w-4 h-4 shrink-0 text-rose-450 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}

          {successInfo && (
            <div className="mt-1 p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold leading-relaxed flex items-start gap-2">
              <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
              <span>{successInfo}</span>
            </div>
          )}

          {/* Action triggers */}
          <button
            type="submit"
            disabled={isLoading || isGoogleLoading}
            className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-emerald-950 font-black text-xs py-3.5 rounded-xl mt-3 flex items-center justify-center gap-1.5 transition cursor-pointer shadow-lg shadow-emerald-500/10 uppercase tracking-wider"
            id="login-submit-button"
          >
            {isLoading ? "VÉRIFICATION..." : "Secure Sign In 🔒"}
          </button>
        </form>

        <div className="relative my-5 flex py-1 items-center">
          <div className="flex-grow border-t border-emerald-900/40"></div>
          <span className="flex-shrink mx-4 text-[9px] font-mono text-emerald-500/50 font-bold uppercase tracking-wider">OU BIEN</span>
          <div className="flex-grow border-t border-emerald-900/40"></div>
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={isLoading || isGoogleLoading}
          className="w-full bg-slate-950 hover:bg-slate-900 border border-emerald-500/30 text-white font-extrabold text-xs py-3.5 rounded-xl flex items-center justify-center gap-2.5 transition cursor-pointer hover:shadow-lg hover:shadow-emerald-500/10 uppercase tracking-wider"
          id="google-signin-btn"
        >
          <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-[18px] h-[18px] shrink-0">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
          </svg>
          <span>{isGoogleLoading ? "Connexion Google..." : "S'identifier via Gmail"}</span>
        </button>

        {/* Guest View option anchor */}
        <div className="mt-6 border-t border-emerald-900/40 pt-4 text-center">
          <p className="text-[11px] text-emerald-300/60 font-semibold leading-relaxed">
            Consulter l'état d'architecture publique ? <br />
            <button
              onClick={() => onLoginSuccess({ email: null, role: null, mfaVerified: false }, false)}
              className="text-emerald-400 hover:text-emerald-300 font-extrabold underline mt-1 cursor-pointer"
            >
              Continuer en lecture seule (Guest Mode)
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}
