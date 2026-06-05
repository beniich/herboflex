import React, { useState, useRef, useEffect } from "react";
import { ShieldCheck, RefreshCw, AlertTriangle, CheckCircle2, Lock } from "lucide-react";
import { Session } from "../types";

interface VerificationHubProps {
  session: Session | null;
  onVerifyMFA: (code: string) => Promise<boolean>;
  isActionLoading?: boolean;
}

export default function VerificationHub({ session, onVerifyMFA, isActionLoading = false }: VerificationHubProps) {
  const [pin, setPin] = useState<string[]>(Array(6).fill(""));
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Focus first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newPin = [...pin];
    // Keep only the last character entered
    newPin[index] = value.substring(value.length - 1);
    setPin(newPin);
    setError(null);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    if (!/^\d{6}$/.test(pastedData)) {
      setError("Veuillez coller un code composé d'exactement 6 chiffres.");
      return;
    }

    const newPin = pastedData.split("");
    setPin(newPin);
    setError(null);
    inputRefs.current[5]?.focus();
  };

  const handleVerify = async () => {
    const code = pin.join("");
    if (code.length !== 6) {
      setError("Veuillez remplir les 6 cases de sécurité.");
      return;
    }

    setError(null);
    try {
      const isOk = await onVerifyMFA(code);
      if (isOk) {
        setSuccess(true);
      } else {
        setError("Code MFA erroné ou expiré. Essayez 123456 pour de fausses certs ou configurer sur l'onglet MFA.");
        // Ripple effect: shake input
      }
    } catch (err) {
      setError("Une erreur de communication est survenue.");
    }
  };

  const handleResend = () => {
    setResending(true);
    setResendSuccess(false);
    setTimeout(() => {
      setResending(false);
      setResendSuccess(true);
      // Reset inputs
      setPin(Array(6).fill(""));
      inputRefs.current[0]?.focus();
      setError(null);
      setTimeout(() => setResendSuccess(false), 4000);
    }, 1500);
  };

  return (
    <div className="w-full relative overflow-hidden" id="verification-hub-workspace">
      {/* Background radial highlight */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-emerald-500/10 rounded-full mix-blend-screen filter blur-[80px]" />
      </div>

      <div className="z-10 flex flex-col items-center w-full max-w-2xl mx-auto px-4 py-8 relative">
        
        {/* Title & Description of Security State */}
        <div className="flex items-center gap-2.5 mb-6 text-center select-none" id="vh-header-logo-container">
          <div className="w-9 h-9 rounded-xl bg-slate-950/60 border border-emerald-500/30 flex items-center justify-center shadow-md">
            <Lock className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <span className="text-sm font-black text-white uppercase tracking-wider font-sans block">Herboferme Assurance</span>
            <span className="text-[10px] font-mono text-emerald-500 font-extrabold tracking-widest block uppercase leading-none mt-0.5">MFA Verification Hub</span>
          </div>
        </div>

        <h1 className="text-xl md:text-2xl font-black mb-2 text-white text-center uppercase tracking-tight">
          Portail de Double Authentification Tactique
        </h1>
        <p className="text-xs text-emerald-350/70 mb-8 max-w-md text-center leading-relaxed">
          Saisissez la clé OTP dynamique générée par votre application d'authentification pour débloquer les privilèges CISO et signer les pièces cryptographiques SOC-2.
        </p>

        {/* Shield graphic with pulse rings */}
        <div className="relative mb-8 select-none">
          <div className="absolute inset-0 bg-emerald-500/10 blur-xl rounded-full animate-pulse"></div>
          <div className="relative p-5 rounded-full bg-emerald-950/35 border border-emerald-500/20 backdrop-blur-md shadow-2xl flex items-center justify-center">
            <ShieldCheck size={90} strokeWidth={1} className="text-emerald-450 drop-shadow-[0_0_12px_rgba(16,185,129,0.4)]" />
          </div>
        </div>

        {/* High-Fidelity interactive verification card */}
        <div className="glass-card w-full max-w-md p-6 relative group border border-emerald-500/20 shadow-2xl">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/0 via-emerald-500/3 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          <div className="flex justify-between items-center mb-4">
            <label className="block text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-wider">
              SAISIR LE CODE DE SÉCURITÉ MFA (6 CHIFFRES)
            </label>
            {session?.mfaVerified && (
              <span className="text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-350 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                DÉJÀ CONNECTÉ CISO
              </span>
            )}
          </div>

          {/* Interactive PIN grids */}
          <div className="grid grid-cols-6 gap-2.5 mb-5" id="otp-inputs-grid">
            {pin.map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength={2}
                ref={(el) => (inputRefs.current[index] = el)}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={index === 0 ? handlePaste : undefined}
                className="w-full bg-[#010b05] border border-emerald-900/60 rounded-xl py-3.5 text-center text-xl font-bold font-mono text-emerald-300 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all shadow-inner"
                placeholder="•"
              />
            ))}
          </div>

          {/* Error message slot */}
          {error && (
            <div className="flex items-center gap-2 text-rose-400 bg-rose-950/20 border border-rose-900/30 p-2.5 rounded-xl text-xs mb-4 leading-relaxed">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span className="font-semibold">{error}</span>
            </div>
          )}

          {/* Resend status indicator */}
          {resendSuccess && (
            <div className="flex items-center gap-2 text-emerald-400 bg-emerald-950/20 border border-emerald-900/30 p-2.5 rounded-xl text-xs mb-4 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="font-semibold">Un nouveau jeton simulateur a été ré-émis! Vérifiez l'onglet MFA ou utilisez 123456.</span>
            </div>
          )}

          {/* Verification Actions */}
          <button
            onClick={handleVerify}
            disabled={isActionLoading || success}
            className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 shadow-md ${
              success
                ? "bg-emerald-950 text-emerald-300 border border-emerald-500/30 cursor-default"
                : "bg-emerald-500 hover:bg-emerald-405 text-emerald-950 shadow-emerald-500/10 cursor-pointer active:scale-98"
            }`}
          >
            {isActionLoading ? (
              <span className="flex items-center justify-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                SIGNATURE ET VALIDATION ISO...
              </span>
            ) : success ? (
              <span className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                ACCRÉDITATION MFA VALIDE !
              </span>
            ) : (
              "Vérifier l’Intégrité du Token"
            )}
          </button>

          <div className="text-center mt-4">
            <button
              onClick={handleResend}
              disabled={resending}
              className="text-emerald-450 hover:text-white transition-colors text-[10px] font-mono font-bold tracking-wider uppercase border-b border-dashed border-emerald-800/60 hover:border-white pb-0.5"
            >
              {resending ? "Génération du Token d'Appairage..." : "Rétablir et Réémettre un Code"}
            </button>
          </div>
        </div>

        {/* Compliancy Badges footer */}
        <div className="flex flex-wrap gap-4 mt-10 justify-center">
          <div className="p-2 px-3.5 bg-emerald-950/20 border border-emerald-900/30 rounded-xl flex items-center gap-2 text-[10px] font-mono text-emerald-400 font-bold tracking-wide">
            <ShieldCheck size={14} className="text-emerald-400 animate-pulse" />
            VANNES CONNES SOC-2 APPROVED
          </div>
          <div className="p-2 px-3.5 bg-emerald-950/20 border border-emerald-900/30 rounded-xl flex items-center gap-2 text-[10px] font-mono text-emerald-400 font-bold tracking-wide">
            <ShieldCheck size={14} className="text-emerald-400 animate-pulse" />
            CRYPTAGE RSA-4096 COMPLIANT
          </div>
        </div>

      </div>
    </div>
  );
}
