// Usage: npm run seed  (adds the starter courses only if there are none)
import mongoose from "mongoose";
import { courses } from "../../../Client/src/data/courses.js";
import { env } from "../config/env.js";
import { Course } from "../models/Course.js";

await mongoose.connect(env.mongoUri);
if (await Course.countDocuments()) console.log("Courses already exist, nothing added");
else {
  const rupees = (s) => Number(s.replace(/\D/g, ""));
  await Course.insertMany(courses.map(({ id, ...c }) => ({ ...c, price: rupees(c.price), oldPrice: rupees(c.oldPrice) })));
  console.log(`${courses.length} courses added`);
}
await mongoose.disconnect();
