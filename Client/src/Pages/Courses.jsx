 
import priceAction from "../assets/courses/priceAction.jpg";
import optionTrading from "../assets/courses/optionTrading.jpg";
import stockMarketFundamental from "../assets/courses/StockMarketFundamental.jpg";
import intradayTrading from "../assets/courses/IntradayTrading.jpg";
import technicalAnalysis from "../assets/courses/technicalAnalysis.jpg";
import swingTrading from "../assets/courses/swingTrading.jpg";
const courses = [
  {
    id: 1,
    title: "Price Action Mastery",
    category: "Technical Analysis",
    level: "Advanced",
    rating: "4.9",
    students: "2.5k+",
    price: "₹14,999",
    oldPrice: "₹19,999",
    duration: "8 Weeks",
    image: priceAction,
    badge: "Bestseller",
  },
  {
    id: 2,
    title: "Options Trading Pro",
    category: "Options Trading",
    level: "Intermediate",
    rating: "4.8",
    students: "1.8k+",
    price: "₹9,999",
    oldPrice: "₹14,999",
    duration: "6 Weeks",
    image: optionTrading,
    badge: "Popular",
  },
  {
    id: 3,
    title: "Stock Market Foundation",
    category: "Stock Market",
    level: "Beginner",
    rating: "4.9",
    students: "3.2k+",
    price: "₹4,999",
    oldPrice: "₹7,999",
    duration: "4 Weeks",
    image: stockMarketFundamental,
    badge: "Beginner Friendly",
  },
  {
    id: 4,
    title: "Intraday Trading Mastery",
    category: "Intraday Trading",
    level: "Intermediate",
    rating: "4.8",
    students: "1.5k+",
    price: "₹7,999",
    oldPrice: "₹11,999",
    duration: "5 Weeks",
    image: intradayTrading,
    badge: "Trending",
  },
  {
    id: 5,
    title: "Technical Analysis Pro",
    category: "Technical Analysis",
    level: "Advanced",
    rating: "4.9",
    students: "2.1k+",
    price: "₹12,999",
    oldPrice: "₹17,999",
    duration: "7 Weeks",
    image: technicalAnalysis,
    badge: "Expert Choice",
  },
  {
    id: 6,
    title: "Swing Trading Strategy",
    category: "Swing Trading",
    level: "Intermediate",
    rating: "4.7",
    students: "1.2k+",
    price: "₹6,999",
    oldPrice: "₹9,999",
    duration: "4 Weeks",
    image: swingTrading,
    badge: "New Course",
  },


];

function Courses() {
  return (
    <section className="min-h-screen bg-[#060B14] text-white px-6 py-20">

      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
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
          ].map((category) => (
            <div
              key={category}
              className="p-7 rounded-xl border border-white/10 bg-[#0B1221] hover:border-[#D4AF37] transition duration-300 cursor-pointer"
            >
              <h3 className="text-lg font-semibold">{category}</h3>
              <p className="text-gray-500 text-sm mt-3">
                Learn professional trading skills.
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Courses */}
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">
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

          {courses.map((course) => (
            <div
              key={course.id}
              className="group bg-[#0B1221] border border-white/10 rounded-2xl overflow-hidden hover:border-[#D4AF37]/60 hover:-translate-y-2 transition duration-500"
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
                      {course.oldPrice}
                    </p>
                    <p className="text-2xl font-bold text-[#D4AF37]">
                      {course.price}
                    </p>
                  </div>

                  <button className="px-5 py-3 bg-[#D4AF37] text-black text-sm font-bold rounded-lg hover:bg-[#F1D36B] transition">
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
