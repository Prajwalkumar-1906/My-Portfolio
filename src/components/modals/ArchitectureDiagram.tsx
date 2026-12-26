"use client";

interface ArchitectureDiagramProps {
  type?: "placewise" | "chukta" | "preppilot" | "retention" | "generic";
}

export function ArchitectureDiagram({ type = "generic" }: ArchitectureDiagramProps) {
  if (type === "placewise") {
    return (
      <div className="w-full bg-[#121212] p-4 rounded-xl border border-white/10 overflow-x-auto">
        <div className="text-[11px] font-mono font-bold text-[#E50914] uppercase tracking-wider mb-3">
          Architecture: Explainable &amp; Fair ML Pipeline (PlaceWise)
        </div>
        <svg viewBox="0 0 760 170" className="w-full min-w-[650px] h-auto font-mono text-[11px]">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#E50914" />
            </marker>
          </defs>

          <rect x="10" y="50" width="135" height="70" rx="8" fill="#1f1f1f" stroke="#444" strokeWidth="1.5" />
          <text x="77" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">Dataset</text>
          <text x="77" y="93" fill="#aaa" textAnchor="middle" fontSize="10">5,000 synthetic</text>
          <text x="77" y="107" fill="#888" textAnchor="middle" fontSize="9">student records</text>

          <line x1="145" y1="85" x2="170" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrow)" />

          <rect x="170" y="50" width="135" height="70" rx="8" fill="#1f1f1f" stroke="#E50914" strokeWidth="1.5" />
          <text x="237" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">XGBoost</text>
          <text x="237" y="93" fill="#E50914" textAnchor="middle" fontSize="10">0.87 ROC-AUC</text>
          <text x="237" y="107" fill="#888" textAnchor="middle" fontSize="9">750 held-out test</text>

          <line x1="305" y1="85" x2="330" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrow)" />

          <rect x="330" y="50" width="145" height="70" rx="8" fill="#1f1f1f" stroke="#10b981" strokeWidth="1.5" />
          <text x="402" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">Fairlearn Audit</text>
          <text x="402" y="93" fill="#10b981" textAnchor="middle" fontSize="10">-62% Parity Gap</text>
          <text x="402" y="107" fill="#888" textAnchor="middle" fontSize="9">80.8% → 85.5% acc.</text>

          <line x1="475" y1="85" x2="500" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrow)" />

          <rect x="500" y="50" width="125" height="70" rx="8" fill="#1f1f1f" stroke="#3b82f6" strokeWidth="1.5" />
          <text x="562" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">SHAP + MLflow</text>
          <text x="562" y="93" fill="#60a5fa" textAnchor="middle" fontSize="10">Explanations</text>
          <text x="562" y="107" fill="#888" textAnchor="middle" fontSize="9">Tracking</text>

          <line x1="625" y1="85" x2="650" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrow)" />

          <rect x="650" y="50" width="100" height="70" rx="8" fill="#261010" stroke="#E50914" strokeWidth="1.5" />
          <text x="700" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">FastAPI</text>
          <text x="700" y="93" fill="#E50914" textAnchor="middle" fontSize="10">Streamlit</text>
          <text x="700" y="107" fill="#aaa" textAnchor="middle" fontSize="9">Docker</text>
        </svg>
      </div>
    );
  }

  if (type === "chukta") {
    return (
      <div className="w-full bg-[#121212] p-4 rounded-xl border border-white/10 overflow-x-auto">
        <div className="text-[11px] font-mono font-bold text-[#E50914] uppercase tracking-wider mb-3">
          Architecture: Group Expense &amp; UPI Settlement Engine (Chukta)
        </div>
        <svg viewBox="0 0 760 170" className="w-full min-w-[650px] h-auto font-mono text-[11px]">
          <defs>
            <marker id="arrow2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#E50914" />
            </marker>
          </defs>

          <rect x="10" y="50" width="130" height="70" rx="8" fill="#1f1f1f" stroke="#444" strokeWidth="1.5" />
          <text x="75" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">Next.js Clients</text>
          <text x="75" y="93" fill="#aaa" textAnchor="middle" fontSize="10">JWT Auth</text>
          <text x="75" y="107" fill="#888" textAnchor="middle" fontSize="9">Socket.IO Sync</text>

          <line x1="140" y1="85" x2="170" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrow2)" />

          <rect x="170" y="50" width="135" height="70" rx="8" fill="#1f1f1f" stroke="#10b981" strokeWidth="1.5" />
          <text x="237" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">Integer Paise</text>
          <text x="237" y="93" fill="#10b981" textAnchor="middle" fontSize="10">PostgreSQL</text>
          <text x="237" y="107" fill="#888" textAnchor="middle" fontSize="9">Prisma ORM</text>

          <line x1="305" y1="85" x2="335" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrow2)" />

          <rect x="335" y="50" width="155" height="70" rx="8" fill="#1f1f1f" stroke="#E50914" strokeWidth="1.5" />
          <text x="412" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">Settlement Engine</text>
          <text x="412" y="93" fill="#E50914" textAnchor="middle" fontSize="10">Bitmask DP +</text>
          <text x="412" y="107" fill="#f87171" textAnchor="middle" fontSize="9">Greedy Heap Fallback</text>

          <line x1="490" y1="85" x2="520" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrow2)" />

          <rect x="520" y="50" width="130" height="70" rx="8" fill="#1f1f1f" stroke="#3b82f6" strokeWidth="1.5" />
          <text x="585" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">74–93% Fewer</text>
          <text x="585" y="93" fill="#60a5fa" textAnchor="middle" fontSize="10">Transfers</text>
          <text x="585" y="107" fill="#888" textAnchor="middle" fontSize="9">simulated groups 4–16</text>

          <line x1="650" y1="85" x2="675" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrow2)" />

          <rect x="675" y="50" width="75" height="70" rx="8" fill="#261010" stroke="#E50914" strokeWidth="1.5" />
          <text x="712" y="80" fill="#fff" textAnchor="middle" fontWeight="bold">UPI QR</text>
          <text x="712" y="98" fill="#E50914" textAnchor="middle" fontSize="10">Deep Link</text>
        </svg>
      </div>
    );
  }

  if (type === "preppilot") {
    return (
      <div className="w-full bg-[#121212] p-4 rounded-xl border border-white/10 overflow-x-auto">
        <div className="text-[11px] font-mono font-bold text-[#E50914] uppercase tracking-wider mb-3">
          Architecture: AI Interview Coach with Speech Feedback (PrepPilot)
        </div>
        <svg viewBox="0 0 760 170" className="w-full min-w-[650px] h-auto font-mono text-[11px]">
          <defs>
            <marker id="arrowP" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#E50914" />
            </marker>
          </defs>

          <rect x="10" y="50" width="130" height="70" rx="8" fill="#1f1f1f" stroke="#444" strokeWidth="1.5" />
          <text x="75" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">React + TS</text>
          <text x="75" y="93" fill="#aaa" textAnchor="middle" fontSize="10">Text &amp; Voice</text>
          <text x="75" y="107" fill="#888" textAnchor="middle" fontSize="9">54-Question Bank</text>

          <line x1="140" y1="85" x2="170" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrowP)" />

          <rect x="170" y="50" width="140" height="70" rx="8" fill="#1f1f1f" stroke="#10b981" strokeWidth="1.5" />
          <text x="240" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">faster-whisper</text>
          <text x="240" y="93" fill="#10b981" textAnchor="middle" fontSize="10">Transcription</text>
          <text x="240" y="107" fill="#888" textAnchor="middle" fontSize="9">Pace &amp; Fillers</text>

          <line x1="310" y1="85" x2="340" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrowP)" />

          <rect x="340" y="50" width="145" height="70" rx="8" fill="#1f1f1f" stroke="#E50914" strokeWidth="1.5" />
          <text x="412" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">FastAPI + LLM</text>
          <text x="412" y="93" fill="#E50914" textAnchor="middle" fontSize="10">Gemini/OpenAI</text>
          <text x="412" y="107" fill="#f87171" textAnchor="middle" fontSize="9">4-Dimension Rubric</text>

          <line x1="485" y1="85" x2="515" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrowP)" />

          <rect x="515" y="50" width="125" height="70" rx="8" fill="#1f1f1f" stroke="#3b82f6" strokeWidth="1.5" />
          <text x="577" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">PostgreSQL</text>
          <text x="577" y="93" fill="#60a5fa" textAnchor="middle" fontSize="10">SQLAlchemy</text>
          <text x="577" y="107" fill="#888" textAnchor="middle" fontSize="9">Docker</text>

          <line x1="640" y1="85" x2="665" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrowP)" />

          <rect x="665" y="50" width="85" height="70" rx="8" fill="#261010" stroke="#E50914" strokeWidth="1.5" />
          <text x="707" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">Adaptive</text>
          <text x="707" y="93" fill="#E50914" textAnchor="middle" fontSize="10">Analytics</text>
          <text x="707" y="107" fill="#aaa" textAnchor="middle" fontSize="9">Dashboard</text>
        </svg>
      </div>
    );
  }

  if (type === "retention") {
    return (
      <div className="w-full bg-[#121212] p-4 rounded-xl border border-white/10 overflow-x-auto">
        <div className="text-[11px] font-mono font-bold text-[#E50914] uppercase tracking-wider mb-3">
          Architecture: Churn Classification Pipeline
        </div>
        <svg viewBox="0 0 760 170" className="w-full min-w-[650px] h-auto font-mono text-[11px]">
          <defs>
            <marker id="arrow3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#E50914" />
            </marker>
          </defs>

          <rect x="15" y="50" width="145" height="70" rx="8" fill="#1f1f1f" stroke="#444" strokeWidth="1.5" />
          <text x="87" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">Transaction Data</text>
          <text x="87" y="93" fill="#aaa" textAnchor="middle" fontSize="10">Historical Logs</text>

          <line x1="160" y1="85" x2="195" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrow3)" />

          <rect x="195" y="50" width="155" height="70" rx="8" fill="#1f1f1f" stroke="#3b82f6" strokeWidth="1.5" />
          <text x="272" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">Feature Engineering</text>
          <text x="272" y="93" fill="#60a5fa" textAnchor="middle" fontSize="10">Recency &amp; Frequency</text>

          <line x1="350" y1="85" x2="385" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrow3)" />

          <rect x="385" y="50" width="160" height="70" rx="8" fill="#1f1f1f" stroke="#E50914" strokeWidth="1.5" />
          <text x="465" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">Classifiers</text>
          <text x="465" y="93" fill="#E50914" textAnchor="middle" fontSize="10">Random Forest / XGB</text>

          <line x1="545" y1="85" x2="580" y2="85" stroke="#E50914" strokeWidth="2" markerEnd="url(#arrow3)" />

          <rect x="580" y="50" width="150" height="70" rx="8" fill="#261010" stroke="#10b981" strokeWidth="1.5" />
          <text x="655" y="75" fill="#fff" textAnchor="middle" fontWeight="bold">Risk Scores</text>
          <text x="655" y="93" fill="#10b981" textAnchor="middle" fontSize="10">Churn Review</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#121212] p-4 rounded-xl border border-white/10">
      <div className="text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-wider mb-2">
        System Dataflow Overview
      </div>
      <div className="flex items-center justify-between gap-3 text-xs font-mono text-zinc-300 py-2 overflow-x-auto">
        <span className="p-2.5 rounded bg-zinc-800 border border-white/10">Input</span>
        <span className="text-[#E50914]">→</span>
        <span className="p-2.5 rounded bg-zinc-800 border border-[#E50914]/40 text-white">Processing</span>
        <span className="text-[#E50914]">→</span>
        <span className="p-2.5 rounded bg-zinc-800 border border-white/10">Storage</span>
        <span className="text-[#E50914]">→</span>
        <span className="p-2.5 rounded bg-zinc-800 border border-emerald-500/40 text-emerald-400">Output</span>
      </div>
    </div>
  );
}
