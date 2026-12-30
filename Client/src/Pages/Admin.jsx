import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../lib/api";

const blankCourse = {
  title: "",
  category: "",
  level: "Beginner",
  rating: "",
  students: "",
  price: "",
  oldPrice: "",
  duration: "",
  image: "/images/courses/priceAction.jpg",
  badge: "",
  description: "",
  isPublished: true,
};

const tabs = ["Overview", "Courses", "Requests", "Testimonials", "Students"];

function Admin() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("Overview");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [overview, setOverview] = useState({});
  const [courses, setCourses] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState("");
  const [courseForm, setCourseForm] = useState(blankCourse);
  const [reviewForm, setReviewForm] = useState({ name: "", course: "", review: "", rating: 5 });

  const refreshDashboard = useCallback(async () => {
    const [overviewResult, coursesResult, inquiriesResult, reviewsResult, usersResult] = await Promise.all([
      apiRequest("/admin/overview"),
      apiRequest("/admin/courses"),
      apiRequest("/admin/inquiries"),
      apiRequest("/admin/testimonials"),
      apiRequest("/admin/users"),
    ]);
    setOverview(overviewResult.overview);
    setCourses(coursesResult.courses);
    setInquiries(inquiriesResult.inquiries);
    setTestimonials(reviewsResult.testimonials);
    setStudents(usersResult.users);
  }, []);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const { user: currentUser } = await apiRequest("/auth/whoami");
        if (currentUser.role !== "admin") {
          navigate("/", { replace: true });
          return;
        }
        if (active) setUser(currentUser);
        await refreshDashboard();
      } catch (requestError) {
        if (active) {
          setError(requestError.message);
          if (requestError.status === 401) navigate("/login", { replace: true });
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [navigate, refreshDashboard]);

  async function runAction(action, successMessage) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await action();
      await refreshDashboard();
      setNotice(successMessage);
      return true;
    } catch (requestError) {
      setError(requestError.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  function startEdit(course) {
    setEditingId(course._id);
    setCourseForm({ ...blankCourse, ...course });
    setActiveTab("Courses");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetCourseForm() {
    setEditingId("");
    setCourseForm(blankCourse);
  }

  function handleCourseSubmit(event) {
    event.preventDefault();
    const path = editingId ? `/admin/courses/${editingId}` : "/admin/courses";
    runAction(
      () => apiRequest(path, { method: editingId ? "PATCH" : "POST", body: courseForm }),
      editingId ? "Course updated." : "Course created."
    ).then((success) => success && resetCourseForm());
  }

  function handleLogout() {
    apiRequest("/auth/logout", { method: "POST" }).catch(() => {}).finally(() => navigate("/login", { replace: true }));
  }

  if (loading) {
    return <main className="min-h-[60vh] bg-[#060B14] px-6 py-20 text-center text-gray-400">Loading admin panel...</main>;
  }

  if (!user) {
    return (
      <main className="min-h-[60vh] bg-[#060B14] px-6 py-20 text-center text-white">
        <p className="text-amber-300">{error || "Admin access required."}</p>
        <Link to="/login" className="mt-4 inline-block text-[#D4AF37]">Go to login</Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#060B14] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">Trade Nest</p>
            <h1 className="mt-2 text-3xl font-bold">Admin dashboard</h1>
            <p className="mt-1 text-sm text-gray-400">Signed in as {user.name}</p>
          </div>
          <button onClick={handleLogout} className="rounded-lg border border-white/15 px-4 py-2 text-sm text-gray-300 transition hover:border-[#D4AF37] hover:text-white">
            Sign out
          </button>
        </header>

        <nav className="mb-6 flex gap-2 overflow-x-auto rounded-xl border border-white/10 bg-[#0B1221] p-2" aria-label="Admin sections">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              aria-current={activeTab === tab ? "page" : undefined}
              className={`shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition ${activeTab === tab ? "bg-[#D4AF37] text-[#080B15]" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
            >
              {tab}
            </button>
          ))}
        </nav>

        {error && <p className="mb-4 rounded-lg border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-200" role="alert">{error}</p>}
        {notice && <p className="mb-4 rounded-lg border border-emerald-400/20 bg-emerald-400/10 p-3 text-sm text-emerald-200" role="status">{notice}</p>}
        {busy && <p className="mb-4 text-sm text-gray-500" aria-live="polite">Saving changes...</p>}

        {activeTab === "Overview" && (
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[
              ["All courses", overview.courses],
              ["Published courses", overview.publishedCourses],
              ["New requests", overview.newInquiries],
              ["All requests", overview.totalInquiries],
              ["Reviews awaiting approval", overview.pendingTestimonials],
              ["Student accounts", overview.users],
            ].map(([label, value], index) => (
              <article key={label} className="motion-card animate-enter rounded-2xl border border-white/10 bg-[#0B1221] p-6" style={{ animationDelay: `${index * 60}ms` }}>
                <p className="text-sm text-gray-400">{label}</p>
                <p className="mt-3 text-3xl font-bold text-[#E4C342]">{value ?? 0}</p>
              </article>
            ))}
          </section>
        )}

        {activeTab === "Courses" && (
          <section className="grid gap-6 xl:grid-cols-[minmax(300px,0.85fr)_minmax(0,1.15fr)]">
            <form onSubmit={handleCourseSubmit} className="h-fit space-y-4 rounded-2xl border border-white/10 bg-[#0B1221] p-5 sm:p-6">
              <h2 className="text-xl font-bold">{editingId ? "Edit course" : "Add a course"}</h2>
              {[
                ["title", "Title", true], ["category", "Category", true], ["level", "Level", true],
                ["price", "Price", true], ["oldPrice", "Old price", false], ["duration", "Duration", true],
                ["rating", "Rating", false], ["students", "Student count", false], ["image", "Image path", true], ["badge", "Badge", false],
              ].map(([name, label, required]) => (
                <label key={name} className="block text-sm text-gray-300">
                  {label}
                  <input required={required} name={name} value={courseForm[name] ?? ""} onChange={(event) => setCourseForm({ ...courseForm, [name]: event.target.value })} className="mt-1 w-full rounded-lg border border-white/10 bg-[#060B14] px-3 py-2 text-white outline-none transition focus:border-[#D4AF37]" />
                </label>
              ))}
              <label className="block text-sm text-gray-300">
                Description
                <textarea name="description" rows="3" value={courseForm.description ?? ""} onChange={(event) => setCourseForm({ ...courseForm, description: event.target.value })} className="mt-1 w-full rounded-lg border border-white/10 bg-[#060B14] px-3 py-2 text-white outline-none transition focus:border-[#D4AF37]" />
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-300">
                <input type="checkbox" checked={Boolean(courseForm.isPublished)} onChange={(event) => setCourseForm({ ...courseForm, isPublished: event.target.checked })} className="accent-[#D4AF37]" />
                Published on the site
              </label>
              <div className="flex gap-3">
                <button disabled={busy} className="rounded-lg bg-[#D4AF37] px-4 py-2 font-bold text-[#080B15] transition hover:-translate-y-0.5 disabled:opacity-50">{editingId ? "Save course" : "Add course"}</button>
                {editingId && <button type="button" onClick={resetCourseForm} className="rounded-lg border border-white/15 px-4 py-2 text-sm">Cancel</button>}
              </div>
            </form>

            <div className="space-y-3">
              <h2 className="text-xl font-bold">Course catalogue ({courses.length})</h2>
              {courses.map((course) => (
                <article key={course._id} className="motion-card flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0B1221] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <img src={course.image} alt="" className="h-14 w-16 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold">{course.title}</h3>
                      <p className="mt-1 text-xs text-gray-500">{course.category} · {course.level} · {course.isPublished ? "Published" : "Draft"}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(course)} className="rounded-lg border border-white/10 px-3 py-2 text-xs transition hover:border-[#D4AF37]">Edit</button>
                    <button onClick={() => window.confirm(`Delete ${course.title}?`) && runAction(() => apiRequest(`/admin/courses/${course._id}`, { method: "DELETE" }), "Course deleted.")} className="rounded-lg border border-red-400/20 px-3 py-2 text-xs text-red-300 transition hover:bg-red-400/10">Delete</button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTab === "Requests" && (
          <section className="space-y-3">
            <h2 className="mb-4 text-xl font-bold">Contact and consultation requests ({inquiries.length})</h2>
            {inquiries.length === 0 && <p className="rounded-xl border border-white/10 bg-[#0B1221] p-6 text-gray-400">No requests received yet.</p>}
            {inquiries.map((inquiry) => (
              <article key={inquiry._id} className="motion-card rounded-xl border border-white/10 bg-[#0B1221] p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#D4AF37]">{inquiry.type} · {new Date(inquiry.createdAt).toLocaleString()}</p>
                    <h3 className="mt-2 text-lg font-semibold">{inquiry.name}</h3>
                    <p className="text-sm text-gray-400">{inquiry.email}{inquiry.phone ? ` · ${inquiry.phone}` : ""}{inquiry.course ? ` · ${inquiry.course}` : ""}</p>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-300">{inquiry.message}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select value={inquiry.status} onChange={(event) => runAction(() => apiRequest(`/admin/inquiries/${inquiry._id}/status`, { method: "PATCH", body: { status: event.target.value } }), "Request status updated.")} className="rounded-lg border border-white/10 bg-[#060B14] px-3 py-2 text-sm text-white">
                      <option value="new">New</option><option value="contacted">Contacted</option><option value="closed">Closed</option>
                    </select>
                    <button onClick={() => window.confirm("Delete this request?") && runAction(() => apiRequest(`/admin/inquiries/${inquiry._id}`, { method: "DELETE" }), "Request deleted.")} className="rounded-lg px-3 py-2 text-sm text-red-300 hover:bg-red-400/10">Delete</button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {activeTab === "Testimonials" && (
          <section className="grid gap-6 xl:grid-cols-[minmax(280px,0.7fr)_minmax(0,1.3fr)]">
            <form onSubmit={(event) => {
              event.preventDefault();
              runAction(() => apiRequest("/admin/testimonials", { method: "POST", body: reviewForm }), "Review added as pending approval.").then((success) => success && setReviewForm({ name: "", course: "", review: "", rating: 5 }));
            }} className="h-fit space-y-4 rounded-2xl border border-white/10 bg-[#0B1221] p-5">
              <h2 className="text-xl font-bold">Add a real student review</h2>
              <input required maxLength="100" placeholder="Student name" value={reviewForm.name} onChange={(event) => setReviewForm({ ...reviewForm, name: event.target.value })} className="w-full rounded-lg border border-white/10 bg-[#060B14] px-3 py-2 outline-none focus:border-[#D4AF37]" />
              <input required maxLength="120" placeholder="Course" value={reviewForm.course} onChange={(event) => setReviewForm({ ...reviewForm, course: event.target.value })} className="w-full rounded-lg border border-white/10 bg-[#060B14] px-3 py-2 outline-none focus:border-[#D4AF37]" />
              <textarea required maxLength="2000" rows="4" placeholder="Review text" value={reviewForm.review} onChange={(event) => setReviewForm({ ...reviewForm, review: event.target.value })} className="w-full rounded-lg border border-white/10 bg-[#060B14] px-3 py-2 outline-none focus:border-[#D4AF37]" />
              <label className="block text-sm text-gray-300">Rating
                <select value={reviewForm.rating} onChange={(event) => setReviewForm({ ...reviewForm, rating: Number(event.target.value) })} className="mt-1 w-full rounded-lg border border-white/10 bg-[#060B14] px-3 py-2 text-white">
                  {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} / 5</option>)}
                </select>
              </label>
              <button disabled={busy} className="rounded-lg bg-[#D4AF37] px-4 py-2 font-bold text-[#080B15] disabled:opacity-50">Add review</button>
            </form>
            <div className="space-y-3">
              <h2 className="text-xl font-bold">Review moderation ({testimonials.length})</h2>
              {testimonials.length === 0 && <p className="rounded-xl border border-white/10 bg-[#0B1221] p-6 text-gray-400">No reviews yet.</p>}
              {testimonials.map((review) => (
                <article key={review._id} className="motion-card rounded-xl border border-white/10 bg-[#0B1221] p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><h3 className="font-semibold">{review.name} <span className="text-sm font-normal text-gray-500">· {review.course}</span></h3><p className="mt-2 text-sm text-gray-300">{review.review}</p><p className="mt-2 text-xs text-[#D4AF37]">{review.rating}/5 · {review.isApproved ? "Approved" : "Pending approval"}</p></div>
                    <div className="flex gap-2">
                      <button onClick={() => runAction(() => apiRequest(`/admin/testimonials/${review._id}`, { method: "PATCH", body: { isApproved: !review.isApproved } }), review.isApproved ? "Review hidden." : "Review approved.")} className="rounded-lg border border-white/10 px-3 py-2 text-xs hover:border-[#D4AF37]">{review.isApproved ? "Hide" : "Approve"}</button>
                      <button onClick={() => window.confirm("Delete this review?") && runAction(() => apiRequest(`/admin/testimonials/${review._id}`, { method: "DELETE" }), "Review deleted.")} className="rounded-lg px-3 py-2 text-xs text-red-300 hover:bg-red-400/10">Delete</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTab === "Students" && (
          <section>
            <h2 className="mb-4 text-xl font-bold">Registered accounts ({students.length})</h2>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#0B1221]">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-gray-500"><tr><th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Role</th><th className="p-4">Joined</th><th className="p-4">Status</th><th className="p-4">Action</th></tr></thead>
                <tbody>{students.map((student) => <tr key={student._id} className="border-b border-white/5 last:border-0"><td className="p-4">{student.name}</td><td className="p-4 text-gray-400">{student.email}</td><td className="p-4 capitalize">{student.role}</td><td className="p-4 text-gray-500">{new Date(student.createdAt).toLocaleDateString()}</td><td className="p-4"><span className={student.isActive === false ? "text-red-300" : "text-emerald-300"}>{student.isActive === false ? "Disabled" : "Active"}</span></td><td className="p-4">{student.role === "student" && <button onClick={() => runAction(() => apiRequest(`/admin/users/${student._id}/status`, { method: "PATCH", body: { isActive: student.isActive === false } }), student.isActive === false ? "Student enabled." : "Student disabled.")} className="rounded-lg border border-white/10 px-3 py-2 text-xs hover:border-[#D4AF37]">{student.isActive === false ? "Enable" : "Disable"}</button>}</td></tr>)}</tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default Admin;
