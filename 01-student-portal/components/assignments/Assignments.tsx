import { useState } from "react";
import { ClipboardList, Clock, CheckCircle2, Upload, X } from "lucide-react";

export default function Assignments() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [assignments, setAssignments] = useState([
    { title: "Machine Learning Report", subject: "AI & ML", due: "22 Aug 2026", status: "Pending" },
    { title: "Physics Lab Record", subject: "Physics", due: "25 Aug 2026", status: "Pending" },
    { title: "React Mini Project", subject: "Computer Science", due: "29 Aug 2026", status: "Submitted" },
    { title: "Mathematics Problem Set", subject: "Mathematics", due: "31 Aug 2026", status: "Pending" }
  ]);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const select = e.target.assignment.value;
    setAssignments(prev => prev.map(a => 
      a.title === select ? { ...a, status: "Submitted" } : a
    ));
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Assignments</h1>
          <p className="text-sm text-slate-500">Manage upcoming and submitted work.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
        >
          <Upload size={16} /> New Submission
        </button>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <Card I={ClipboardList} t="Total" v="12" />
        <Card I={Clock} t="Pending" v="8" />
        <Card I={CheckCircle2} t="Submitted" v="4" />
      </div>

      <div className="space-y-3">
        {assignments.map((x) => (
          <div key={x.title} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
            <div>
              <h3 className="font-semibold text-slate-800">{x.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{x.subject} • Due {x.due}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${x.status === 'Submitted' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-amber-50 text-amber-600 border border-amber-200'}`}>
              {x.status}
            </span>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden animate-in zoom-in-95">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">Submit Assignment</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Select Assignment</label>
                <select name="assignment" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                  {assignments.filter(a => a.status === 'Pending').map(a => (
                    <option key={a.title} value={a.title}>{a.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Upload File</label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                  <Upload size={24} className="mx-auto text-slate-400 mb-2" />
                  <p className="text-sm text-slate-600">Click to upload or drag and drop</p>
                  <p className="text-xs text-slate-400 mt-1">PDF, DOCX, ZIP up to 50MB</p>
                </div>
              </div>
              <button type="submit" className="w-full py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm">
                Submit Work
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Card({ I, t, v }: any) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500 font-medium mb-1">{t}</p>
        <p className="text-3xl font-bold text-slate-800">{v}</p>
      </div>
      <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center">
        <I className="text-indigo-600" />
      </div>
    </div>
  );
}