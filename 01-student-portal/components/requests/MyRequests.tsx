import { useState } from "react";
import { FileClock, Plus, X } from "lucide-react";

export default function MyRequests() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [requests, setRequests] = useState([
    { title: "Leave Request", date: "22 Aug 2026", status: "Pending" },
    { title: "Bonafide Certificate", date: "18 Aug 2026", status: "Approved" },
    { title: "ID Card Correction", date: "12 Aug 2026", status: "Approved" }
  ]);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const type = e.target.requestType.value;
    const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    
    setRequests(prev => [{ title: type, date: date, status: "Pending" }, ...prev]);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">My Requests</h1>
          <p className="text-sm text-slate-500">Track requests submitted to the school.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors shadow-sm"
        >
          <Plus size={17} /> New Request
        </button>
      </header>

      <section className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
        {requests.map((x, i) => (
          <div key={i} className="flex items-center justify-between gap-4 border-b border-slate-100 p-5 last:border-0 hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-4">
              <span className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <FileClock size={20} />
              </span>
              <div>
                <p className="font-semibold text-slate-800">{x.title}</p>
                <p className="text-xs text-slate-500 mt-1">Submitted {x.date}</p>
              </div>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${x.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-amber-50 text-amber-600 border border-amber-200'}`}>
              {x.status}
            </span>
          </div>
        ))}
      </section>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden animate-in zoom-in-95">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">Submit New Request</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Request Type</label>
                <select name="requestType" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                  <option value="Leave Request">Leave Request</option>
                  <option value="Bonafide Certificate">Bonafide Certificate</option>
                  <option value="Transfer Certificate">Transfer Certificate</option>
                  <option value="Fee Receipt Copy">Fee Receipt Copy</option>
                  <option value="General Complaint">General Complaint</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Details (Optional)</label>
                <textarea 
                  rows={3}
                  placeholder="Provide any additional context here..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                ></textarea>
              </div>
              <button type="submit" className="w-full py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}