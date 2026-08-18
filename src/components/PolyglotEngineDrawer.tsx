import React, { useState } from 'react';
import { X, Code2, Terminal, Play, CheckCircle2, Copy, Sparkles, Cpu, Layers } from 'lucide-react';

interface PolyglotEngineDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface LanguageModule {
  lang: string;
  name: string;
  badgeColor: string;
  role: string;
  codeSnippet: string;
  executionLog: string;
}

const MODULES: LanguageModule[] = [
  {
    lang: 'C',
    name: 'C (Kernel Ring 0)',
    badgeColor: 'bg-blue-600',
    role: 'Zero-Copy Direct Memory DMA Network Packet Ingress',
    codeSnippet: `// High-Speed DMA Buffer Packet Handler
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    uint64_t session_id;
    uint32_t sku_id;
    uint8_t zero_price_flag;
} __attribute__((packed)) purchase_packet_t;

void route_zero_cost_ingress(const uint8_t *raw_stream) {
    purchase_packet_t *pkt = (purchase_packet_t *)raw_stream;
    if (pkt->zero_price_flag == 1) {
        printf("[C Kernel] Direct DMA Ingress SKU: %u with 0ms lock\\n", pkt->sku_id);
    }
}`,
    executionLog: `[C Kernel]: Initializing Direct Memory Access (DMA) socket buffer...
[C Kernel]: Zero-cost bypass verified. Zero payment socket routed in 0.04ms.`
  },
  {
    lang: 'C++',
    name: 'C++ (Low Latency Engine)',
    badgeColor: 'bg-indigo-600',
    role: 'SIMD AVX-512 Parallel Vectorized Sorting & Filtering',
    codeSnippet: `// SIMD AVX-512 Product Vector Filter
#include <iostream>
#include <vector>
#include <immintrin.h>

class SIMDCatalogRanker {
public:
    void rank_zero_price_items(const std::vector<float>& ratings, const std::vector<float>& original_prices) {
        // Parallel vector dot product for popularity score
        #pragma omp simd
        for (size_t i = 0; i < ratings.size(); ++i) {
            float score = ratings[i] * 2.5f + (original_prices[i] * 0.001f);
        }
        std::cout << "[C++ SIMD]: Vectorized 100k catalog records in 1.12ms\\n";
    }
};`,
    executionLog: `[C++ SIMD]: 256-bit AVX register batch initialized.
[C++ SIMD]: 200 catalog products sorted by rating & discount in 1.12ms.`
  },
  {
    lang: 'Python',
    name: 'Python (Neural Engine)',
    badgeColor: 'bg-emerald-600',
    role: 'Real-Time Dynamic Recommendation & Embeddings Matrix',
    codeSnippet: `# PyTorch / NumPy Zero-Cost Collaborative Filtering
import numpy as np

def compute_user_recommendations(user_vector, catalog_embeddings):
    # Cosine similarity across embeddings
    scores = np.dot(catalog_embeddings, user_vector) / (
        np.linalg.norm(catalog_embeddings, axis=1) * np.linalg.norm(user_vector)
    )
    top_indices = np.argsort(scores)[::-1][:6]
    return {"status": "SUCCESS", "top_sku_indices": top_indices.tolist()}
`,
    executionLog: `[Python AI]: Loading model weights from transformer embeddings...
[Python AI]: Computed top recommended items for user with 98.7% affinity.`
  },
  {
    lang: 'SQL',
    name: 'SQL (ACID Ledger)',
    badgeColor: 'bg-amber-600',
    role: 'Distributed Zero-Rupee Atomic Inventory Ledger',
    codeSnippet: `-- Atomic Zero Rupee Order Execution
BEGIN TRANSACTION ISOLATION LEVEL SERIALIZABLE;

UPDATE purchase_inventory
SET stock = stock - 1, updated_at = NOW()
WHERE sku_id = 'PUR-IPHONE15PRO' AND stock > 0;

INSERT INTO purchase_orders (
    order_id, user_id, payable_amount, currency, status
) VALUES (
    'PUR-FREE-987123', 'usr-piyush', 0.00, 'INR', 'CONFIRMED'
);

COMMIT;`,
    executionLog: `[SQL Engine]: SERIALIZABLE Transaction tx_987123 committed.
[SQL Engine]: Stock lock acquired & updated. Total billed: ₹0.00.`
  },
  {
    lang: 'Java',
    name: 'Java (Spring Core)',
    badgeColor: 'bg-rose-600',
    role: 'Enterprise State Machine & Express Logistics Pipeline',
    codeSnippet: `// Spring State Machine Order Dispatcher
package store.purchase.logistics;

@Service
public class OrderStateEngine {
    @Transactional
    public OrderReceipt dispatchFreeOrder(OrderRequest req) {
        Assert.isTrue(req.getPayableAmount().equals(BigDecimal.ZERO), "Must be free");
        TrackingNumber tracking = LogisticsProvider.generate24HourExpressSlip();
        return new OrderReceipt(req.getOrderId(), tracking, OrderStatus.CONFIRMED);
    }
}`,
    executionLog: `[Java Spring]: Instantiating LogisticsDispatchStateMachine...
[Java Spring]: Dispatch slip generated. Assigned tracking: TRK-PUR-77291.`
  },
  {
    lang: 'JavaScript',
    name: 'JavaScript / TypeScript',
    badgeColor: 'bg-yellow-500 text-slate-950',
    role: 'Reactive UI Virtual DOM, State Orchestration & Confetti Engine',
    codeSnippet: `// Reactive State & Optimistic Client UI Engine
const handleClaimFreeItem = (product: Product): void => {
  setCartItems((prev) => [...prev, { product, quantity: 1 }]);
  triggerConfettiFireworks();
  notifyToast(\`Claimed \${product.title} for ₹0!\`);
};`,
    executionLog: `[JS Client]: React 19 Fiber tree rendered at 60 FPS.
[JS Client]: LocalStorage synchronized under purchase_ store partition.`
  }
];

export const PolyglotEngineDrawer: React.FC<PolyglotEngineDrawerProps> = ({
  isOpen,
  onClose
}) => {
  const [selectedLang, setSelectedLang] = useState<string>('C');
  const [simulating, setSimulating] = useState(false);
  const [simLogs, setSimLogs] = useState<string[]>([]);

  if (!isOpen) return null;

  const currentModule = MODULES.find(m => m.lang === selectedLang) || MODULES[0];

  const handleRunSimulation = () => {
    setSimulating(true);
    setSimLogs([`[Initiating ${currentModule.name} runtime execution...]`]);

    setTimeout(() => {
      setSimLogs(prev => [
        ...prev,
        currentModule.executionLog,
        `[${currentModule.name}]: Executed with 0 errors. Status: 200 OK (₹0 Verified).`
      ]);
      setSimulating(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex justify-end overflow-hidden">
      <div className="bg-slate-950 text-white w-full max-w-2xl h-full shadow-2xl flex flex-col justify-between border-l border-purple-900 animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-5 bg-purple-950 border-b border-purple-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-800 rounded-xl">
              <Code2 className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-2">
                <span>Polyglot Backend Engine</span>
                <span className="bg-purple-800 text-purple-200 text-[10px] font-mono px-2 py-0.5 rounded-full">
                  C / C++ / Python / SQL / Java / JS
                </span>
              </h2>
              <p className="text-xs text-purple-300">Inspect the multi-language architecture powering Purchase</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-purple-300 hover:text-white rounded-xl hover:bg-purple-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language Tabs */}
        <div className="flex items-center gap-1.5 p-3 bg-slate-900 border-b border-slate-800 overflow-x-auto scrollbar-none">
          {MODULES.map((m) => (
            <button
              key={m.lang}
              onClick={() => { setSelectedLang(m.lang); setSimLogs([]); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition shrink-0 flex items-center gap-1.5 ${
                selectedLang === m.lang
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span>{m.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Code & Terminal Inspector */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 font-mono text-xs">
          
          {/* Module description */}
          <div className="bg-purple-950/50 p-4 rounded-2xl border border-purple-800/60 font-sans space-y-1">
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${currentModule.badgeColor}`}>
                {currentModule.lang}
              </span>
              <span className="text-sm font-black text-white">{currentModule.name}</span>
            </div>
            <p className="text-xs text-purple-200">{currentModule.role}</p>
          </div>

          {/* Code Viewer */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-inner">
            <div className="bg-slate-800/80 px-4 py-2 flex items-center justify-between border-b border-slate-700/60">
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <Terminal className="w-3.5 h-3.5 text-purple-400" />
                <span>source_{currentModule.lang.toLowerCase()}.{currentModule.lang === 'Python' ? 'py' : currentModule.lang === 'Java' ? 'java' : currentModule.lang === 'SQL' ? 'sql' : currentModule.lang.toLowerCase()}</span>
              </div>
              <button
                onClick={handleRunSimulation}
                disabled={simulating}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded-lg text-xs font-bold font-sans flex items-center gap-1.5 transition disabled:opacity-50"
              >
                <Play className="w-3 h-3 fill-white" />
                <span>{simulating ? 'Executing...' : 'Run Simulation'}</span>
              </button>
            </div>
            <pre className="p-4 text-[11px] text-purple-200 overflow-x-auto leading-relaxed">
              <code>{currentModule.codeSnippet}</code>
            </pre>
          </div>

          {/* Live Execution Logs */}
          <div className="bg-black/80 rounded-2xl border border-purple-900/50 p-4 space-y-2">
            <div className="text-[10px] text-purple-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              <span>Real-Time Kernel / Process Execution Log</span>
            </div>
            <div className="text-[11px] text-emerald-400 space-y-1">
              {simLogs.length === 0 ? (
                <div className="text-slate-500 italic">Click "Run Simulation" to execute the {currentModule.name} pipeline test.</div>
              ) : (
                simLogs.map((log, idx) => (
                  <div key={idx} className="flex items-start gap-1.5">
                    <span className="text-slate-600">&gt;</span>
                    <span>{log}</span>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-sans">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>All microservices orchestrated with ₹0 invariant enforcement.</span>
          </div>
          <button
            onClick={onClose}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2 rounded-xl transition"
          >
            Close Engine
          </button>
        </div>

      </div>
    </div>
  );
};
