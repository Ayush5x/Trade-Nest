import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { api, rupees } from "../api";
import { useAuth } from "../auth";

export default function MyCourses() {
  const { user, loading } = useAuth();
  const [payments, setPayments] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) api("/payments/mine").then((d) => setPayments(d.payments)).catch((e) => setError(e.message));
  }, [user]);

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  const owned = payments?.filter((p) => p.status === "paid") ?? [];

  return (
    <main className="min-h-screen bg-[#060B14] px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold">My courses</h1>
        {error && <p className="mt-4 text-amber-300">{error}</p>}
        {payments && !owned.length && <p className="mt-4 text-gray-400">No courses yet. <Link to="/courses" className="text-[#D4AF37]">Browse courses</Link></p>}
        {owned.map((p) => (
          <div key={p._id} className="mt-4 flex justify-between gap-4 rounded-xl border border-white/10 bg-[#0B1221] p-5">
            <span className="font-semibold">{p.courseTitle}</span>
            {p.course?.contentUrl
              ? <a className="text-[#D4AF37]" href={p.course.contentUrl} target="_blank" rel="noreferrer">Open course</a>
              : <span className="text-gray-500">Content coming soon</span>}
          </div>
        ))}
        {payments?.length > 0 && <h2 className="mt-12 text-xl font-bold">Payment history</h2>}
        {payments?.map((p) => (
          <p key={p._id} className="mt-3 border-b border-white/10 pb-3 text-sm text-gray-400">
            {new Date(p.createdAt).toLocaleDateString("en-IN")}, {p.courseTitle}, {rupees(p.amount)}, {p.status}
          </p>
        ))}
      </div>
    </main>
  );
}
