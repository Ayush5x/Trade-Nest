import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, loadRazorpay, rupees } from "../api";
import { useAuth } from "../auth";

function Courses() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api("/courses").then((d) => setCourses(d.courses)).catch((e) => setMessage(e.message));
  }, []);

  async function enroll(course) {
    if (!user) return navigate("/login");
    setBusy(true);
    setMessage("");
    try {
      await loadRazorpay();
      const order = await api("/payments/order", "POST", { courseId: course._id });
      const checkout = new window.Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: "INR",
        name: "TradeNest",
        description: order.title,
        prefill: { name: user.name, email: user.email },
        theme: { color: "#D4AF37" },
        handler: async (response) => {
          try {
            await api("/payments/verify", "POST", response);
            navigate("/my-courses");
          } catch (e) { setMessage(e.message); }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      checkout.open();
    } catch (e) {
      setMessage(e.message);
      setBusy(false);
    }
  }

  return (
    <section className="min-h-screen bg-[#060B14] text-white px-6 py-20">

      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16 animate-enter">
        <span className="text-[#D4AF37] text-sm font-semibold tracking-[4px] uppercase">
          TradeNest Academy
        </span>

        <h1 className="text-4xl md:text-6xl font-bold mt-5">
          Master The Markets
          <span className="block text-[#D4AF37] mt-2">
            Learn. Trade. Grow.
          </span>
        </h1>

        <p className="text-gray-400 max-w-2xl mx-auto mt-6">
          Upgrade your trading skills with professional courses,
          expert strategies and practical market knowledge.
        </p>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto mb-20">
        <h2 className="text-2xl font-bold mb-8">
          Explore Categories
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            "Stock Market",
            "Technical Analysis",
            "Options Trading",
            "Price Action",
          ].map((category, index) => (
            <div
              key={category}
              className="p-7 rounded-xl border border-white/10 bg-[#0B1221] hover:border-[#D4AF37] transition duration-300 cursor-pointer motion-card animate-enter"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <h3 className="text-lg font-semibold">{category}</h3>
              <p className="text-gray-500 text-sm mt-3">
                Learn professional trading skills.
              </p>
            </div>
          ))}
        </div>
      </div>

      {message && <p role="alert" className="mx-auto mb-6 max-w-7xl text-amber-300">{message}</p>}

      {/* Featured Courses */}
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8 animate-enter">
          <div>
            <span className="text-[#D4AF37] text-xs tracking-widest uppercase">
              Learn From Experts
            </span>
            <h2 className="text-3xl font-bold mt-2">
              Featured Courses
            </h2>
          </div>

          <button className="hidden sm:block text-[#D4AF37] hover:text-white transition">
            View All →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {courses.map((course, index) => (
            <div
              key={course._id}
              className="group bg-[#0B1221] border border-white/10 rounded-2xl overflow-hidden hover:border-[#D4AF37]/60 hover:-translate-y-2 transition duration-500 motion-card animate-enter"
              style={{ animationDelay: `${(index + 1) * 80}ms` }}
            >

              {/* Course Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                <span className="absolute top-4 left-4 bg-[#D4AF37] text-black text-xs font-bold px-3 py-1 rounded">
                  {course.badge}
                </span>
              </div>

              {/* Course Details */}
              <div className="p-6">

                <div className="flex justify-between items-center">
                  <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-wider">
                    {course.category}
                  </span>

                  <span className="text-gray-400 text-xs">
                    {course.level}
                  </span>
                </div>

                <h3 className="text-xl font-bold mt-4 group-hover:text-[#D4AF37] transition">
                  {course.title}
                </h3>

                <div className="flex items-center gap-3 mt-4 text-sm text-gray-400">
                  <span className="text-yellow-400">
                    ★ {course.rating}
                  </span>
                  <span>{course.students} Students</span>
                  <span>{course.duration}</span>
                </div>

                <div className="border-t border-white/10 mt-6 pt-5 flex justify-between items-center">

                  <div>
                    <p className="text-gray-500 text-xs line-through">
                      {course.oldPrice ? rupees(course.oldPrice) : ""}
                    </p>
                    <p className="text-2xl font-bold text-[#D4AF37]">
                      {rupees(course.price)}
                    </p>
                  </div>

                  <button onClick={() => enroll(course)} disabled={busy} className="px-5 py-3 bg-[#D4AF37] text-black text-sm font-bold rounded-lg transition duration-200 hover:-translate-y-0.5 hover:bg-[#F1D36B] active:scale-95">
                    Enroll Now
                  </button>

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}

export default Courses;
