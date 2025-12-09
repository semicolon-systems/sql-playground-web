import React, { useState } from 'react';
import { explainSQL } from '@sql-playground/sdk';
import type { ExplanationResult } from '@sql-playground/sdk';

export default function App() {
  const [sql, setSql] = useState('SELECT id, name FROM users WHERE active = true;');
  const [result, setResult] = useState<ExplanationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExplain = async () => {
    setLoading(true);
    setError(null);

    try {
      const explanation = await explainSQL(sql, {
        dialect: 'postgres',
        apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:3000',
      });
      setResult(explanation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">SQL Playground</h1>
          <p className="text-slate-400">AI-powered SQL query explanation and optimization</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Editor */}
          <div className="bg-slate-700 rounded-lg p-6 shadow-lg">
            <label className="block text-sm font-medium text-slate-300 mb-2">SQL Query</label>
            <textarea
              value={sql}
              onChange={(e) => setSql(e.target.value)}
              className="w-full h-64 bg-slate-800 text-white font-mono p-4 rounded border border-slate-600 focus:border-blue-500 focus:outline-none"
              placeholder="Enter SQL query..."
            />
            <button
              onClick={handleExplain}
              disabled={loading || !sql.trim()}
              className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 text-white font-semibold py-2 px-4 rounded transition"
            >
              {loading ? 'Explaining...' : 'Explain Query'}
            </button>
          </div>

          {/* Results */}
          <div className="bg-slate-700 rounded-lg p-6 shadow-lg">
            {error && (
              <div className="bg-red-900 text-red-100 p-4 rounded mb-4">{error}</div>
            )}

            {result && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-300 mb-1">Summary</h3>
                  <p className="text-white">{result.summary}</p>
                </div>

                {result.optimizations.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-slate-300 mb-2">Optimizations</h3>
                    <div className="space-y-2">
                      {result.optimizations.map((opt, i) => (
                        <div key={i} className="bg-slate-800 p-3 rounded text-sm">
                          <div className="font-semibold text-yellow-400">{opt.title}</div>
                          <div className="text-slate-300 text-xs">{opt.reason}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="text-xs text-slate-400">
                  Confidence: {result.confidence} | Cached: {(result as any).cached ? 'Yes' : 'No'}
                </div>
              </div>
            )}

            {!result && !error && (
              <div className="text-slate-400 text-center py-12">
                Results will appear here
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
