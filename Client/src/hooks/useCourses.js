import { useEffect, useState } from "react";
import { courses as fallbackCourses } from "../data/courses";
import { apiRequest } from "../lib/api";

export function useCourses() {
  const [courses, setCourses] = useState(fallbackCourses);

  useEffect(() => {
    let active = true;
    apiRequest("/courses")
      .then(({ courses: savedCourses }) => {
        if (active && Array.isArray(savedCourses)) {
          setCourses(savedCourses);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  return courses;
}
