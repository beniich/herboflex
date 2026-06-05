export interface Device {
  id: string;
  name: string;
  type: string;
  zone: string;
  status: "Active" | "Alert" | "Offline" | "Rebooting" | "Calibrating";
  metrics: {
    temp?: number;
    humidity?: number;
    ph?: number;
    flowRate?: number;
    rssi: number;
    battery?: number;
  };
  uptime: string;
  lastActive: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  details: string;
  prevHash: string;
  hash: string;
}

export interface ComplianceScore {
  overall: number;
  policyScore: number;
  deviceCompleteness: number;
  auditTrailScore: number;
  mfaCompliance: number;
  restoreStateScore: number;
}

export interface Policy {
  id: string;
  name: string;
  category: string;
  status: "Conforme" | "Attention" | "Incomplet" | "Échec d'Audit";
  mandatory: boolean;
}

export interface Session {
  email: string | null;
  role: "CISO" | "Operator" | null;
  mfaVerified: boolean;
  failedAttempts: number;
  lockoutUntil: number;
  googleToken?: string;
}
