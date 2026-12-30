import mongoose from "mongoose";
import { courses } from "../../../Client/src/data/courses.js";
import { env } from "../config/env.js";
import { Course } from "../models/Course.js";

try {
  await mongoose.connect(env.mongoUri);
  await Course.init();
  for (const course of courses) {
    const { id, ...courseData } = course;
    await Course.updateOne(
      { title: courseData.title },
      { $setOnInsert: courseData },
      { upsert: true }
    );
  }
  console.log(`Seeded ${courses.length} course records (existing records kept).`);
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
