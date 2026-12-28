import { BrowserRouter, Routes, Route, Link  } from 'react-router-dom';
import Courses from './Pages/Courses';
import { useEffect, useState } from 'react';
import { api, rupees } from './api';
import MyCourses from './Pages/MyCourses';
import Admin from './Pages/Admin';
import MarketTicker from './component/MarketTicker'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import Consultation from './Pages/Consultation';
import Contact from './Pages/Contact';
import HomeSections from './component/HomeSections';
import Testimonials from './component/Testimonials';
import Footer from './component/Footer';
import Journal from './Pages/Journal';
import Login from './Pages/Login';
import Tools from './Pages/Tools';
import Signup from './Pages/Signup';

import Research from './Pages/Research'

function Home() {
  const [courses, setCourses] = useState([]);
  useEffect(() => { api('/courses').then((d) => setCourses(d.courses)).catch(() => {}); }, []);

  return (
    <main className="min-h-screen bg-[#080B15]">
      <Hero />

      <section id="listings" className="bg-[#060B14] px-6 py-16 text-white">
  <div className="mx-auto max-w-7xl">
    <div className="mb-8 flex items-end justify-between gap-4 animate-enter">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
          Learn from experts
        </p>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
          Featured Courses
        </h2>
      </div>

      <Link
        to="/courses"
        className="shrink-0 font-semibold text-[#D4AF37] hover:text-white"
      >
        View all courses →
      </Link>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {courses.slice(0, 3).map((course, index) => (
        <article
          key={course._id}
          className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0B1221] motion-card animate-enter"
          style={{ animationDelay: `${(index + 1) * 90}ms` }}
        >
          <div className="relative h-52 overflow-hidden">
            <img
              src={course.image}
              alt={course.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <span className="absolute left-4 top-4 rounded bg-[#D4AF37] px-3 py-1 text-xs font-bold text-black">
              {course.badge}
            </span>
          </div>

          <div className="p-5">
            <p className="text-xs font-semibold uppercase text-[#D4AF37]">
              {course.category}
            </p>
            <h3 className="mt-2 text-xl font-bold transition-colors duration-300 group-hover:text-[#D4AF37]">
              {course.title}
            </h3>
            <p className="mt-3 text-sm text-gray-400">
              {course.level} · {course.duration} · ★ {course.rating}
            </p>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-xl font-bold text-[#D4AF37]">
                {rupees(course.price)}
              </span>
              <Link
                to="/courses"
                className="rounded-lg bg-[#D4AF37] px-4 py-2 text-sm font-bold text-black transition duration-200 hover:-translate-y-0.5 hover:bg-[#F1D36B] active:scale-95"
              >
                View course
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>

      <HomeSections />
      <Testimonials />
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <MarketTicker />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/research" element={<Research/>}/>
        <Route path="/journal" element={<Journal />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/consultation" element={<Consultation />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/my-courses" element={<MyCourses />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<main className="min-h-screen bg-[#060B14] p-16 text-center text-white">Page not found. <Link to="/" className="text-[#D4AF37]">Go home</Link></main>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
