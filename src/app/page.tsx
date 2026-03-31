"use client";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ orgName: "", recognitionType: "", volunteerContributions: "", budget: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.orgName || !form.recognitionType) { setError("Please fill in required fields."); return; }
    setError(""); setLoading(true); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "volunteer-recognition", ...form }) });
      const data = await res.json();
      setResult(data.result || "No response generated.");
    } catch { setError("Failed to generate. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <div style={{ borderLeft: "4px solid hsl(195deg, 70%, 50%)" }} className="pl-4">
          <h1 className="text-3xl font-bold">AI Volunteer Recognition Certificate & Letter Generator</h1>
          <p className="text-gray-400 mt-1">Create heartfelt volunteer appreciation letters, certificates, and awards</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Organization Name *</label>
            <input name="orgName" value={form.orgName} onChange={handleChange} placeholder="e.g. Habitat for Humanity, Local Food Bank" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-sky-500 transition" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Recognition Type *</label>
              <select name="recognitionType" value={form.recognitionType} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-sky-500 transition">
                <option value="">Select type...</option>
                <option>Formal Certificate of Appreciation</option>
                <option>Recognition Letter</option>
                <option>Award Ceremony Script</option>
                <option>Milestone Recognition (hours served)</option>
                <option>Service Award Description</option>
                <option>Social Media Shoutout</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Recognition Budget</label>
              <select name="budget" value={form.budget} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-sky-500 transition">
                <option value="">Select budget...</option>
                <option>No budget (digital only)</option>
                <option>Under $10/volunteer</option>
                <option>$10-25/volunteer</option>
                <option>$25-100/volunteer</option>
                <option>$100+/volunteer</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Volunteer Contributions to Highlight</label>
            <textarea name="volunteerContributions" value={form.volunteerContributions} onChange={handleChange} rows={3} placeholder="What did the volunteer(s) do? (e.g. 200 hours tutoring, organized annual gala, led 5 community cleanups)" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-sky-500 transition resize-none" />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button onClick={handleSubmit} disabled={loading} style={{ background: "hsl(195deg, 70%, 50%)" }} className="w-full py-3 rounded-lg font-semibold text-white hover:opacity-90 transition disabled:opacity-50">
            {loading ? "Generating Recognition..." : "Generate Volunteer Recognition"}
          </button>
        </div>
        {result && (
          <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(195deg, 70%, 50%)" }}>Recognition Materials</h2>
            <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
