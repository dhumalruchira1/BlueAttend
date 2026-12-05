/**
 * Adds the MCA Sem-I Div-B curriculum subjects (and their faculty) from the
 * departmental timetable to the existing database. Additive and idempotent:
 * nothing is deleted, existing accounts and subjects are left alone.
 *
 *   cd backend && npm run seed:timetable
 */
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Department from '../models/Department.js';
import Subject from '../models/Subject.js';
import User from '../models/User.js';

const DEPT_CODE = 'CS';
const SEMESTER = 5;

// Faculty named on the timetable sheet (key = the code printed on the grid).
const FACULTY = [
  { key: 'HP', name: 'Dr Hidayatulla Pirajade', email: 'hidayatulla.pirajade@blueattend.io', employeeId: 'FAC101' },
  { key: 'KS', name: 'Prof. Kiran Suryawanshi', email: 'kiran.suryawanshi@blueattend.io', employeeId: 'FAC102' },
  { key: 'DC', name: 'Dr Devanand Chavan', email: 'devanand.chavan@blueattend.io', employeeId: 'FAC103' },
  { key: 'SC', name: 'Prof. Sapna Chavan', email: 'sapna.chavan@blueattend.io', employeeId: 'FAC104' },
  { key: 'AS', name: 'Prof. Vaishali Shitawan', email: 'vaishali.shitawan@blueattend.io', employeeId: 'FAC105' },
  { key: 'SW', name: 'Prof. Shubham Wadpallwar', email: 'shubham.wadpallwar@blueattend.io', employeeId: 'FAC106' },
  { key: 'SNC', name: 'Prof. Swati Chavan', email: 'swati.chavan@blueattend.io', employeeId: 'FAC107' },
  { key: 'DS', name: 'Prof. Dashrath Suryavanshi', email: 'dashrath.suryavanshi@blueattend.io', employeeId: 'FAC108' },
  { key: 'SD', name: 'Dr Santosh Deshmukh', email: 'santosh.deshmukh@blueattend.io', employeeId: 'FAC109' },
];

// Subject code is unique in the Subject model. The sheet prints PBP506 for both
// practicals, so only the Python practical is added here; give the DSA practical
// its own code and it can be added the same way.
const SUBJECTS = [
  { name: 'Python Programming', code: 'PPR501', faculty: 'HP' },
  { name: 'Data Structure and Algorithms', code: 'DSA502', faculty: 'KS' },
  { name: 'Advanced DBMS', code: 'ADB503', faculty: 'DC' },
  { name: 'Business Statistics', code: 'BST504', faculty: 'SC' },
  { name: 'Software Engineering and Project Management', code: 'SEPA503', faculty: 'AS' },
  { name: 'Fundamentals of Cloud Computing', code: 'FCC510', faculty: 'SW' },
  { name: 'Web Development', code: 'WDF511', faculty: 'SNC' },
  { name: 'Fundamental of Data Science', code: 'FDS512', faculty: 'DS' },
  { name: 'Introduction to Cyber Security', code: 'ICE513', faculty: 'SD' },
  { name: 'Practical based on Python', code: 'PBP506', faculty: 'HP' },
  { name: 'Mini Project', code: 'MP541', faculty: 'DS' },
  { name: 'Soft Skills - I', code: 'BSS507', faculty: 'SD' },
  { name: 'IKS', code: 'IKS508', faculty: 'SW' },
];

const run = async () => {
  await connectDB();

  const department = await Department.findOne({ code: DEPT_CODE });
  if (!department) throw new Error(`Department ${DEPT_CODE} not found — run npm run seed first.`);

  const facultyByKey = {};
  for (const f of FACULTY) {
    let user = await User.findOne({ email: f.email });
    if (!user) {
      user = await User.create({
        name: f.name,
        email: f.email,
        password: 'faculty123',
        role: 'faculty',
        employeeId: f.employeeId,
        department: department._id,
      });
      console.log(`+ faculty  ${f.name} <${f.email}>`);
    } else {
      console.log(`= faculty  ${f.name}`);
    }
    facultyByKey[f.key] = user;
  }

  for (const s of SUBJECTS) {
    const existing = await Subject.findOne({ code: s.code });
    await Subject.findOneAndUpdate(
      { code: s.code },
      {
        name: s.name,
        code: s.code,
        department: department._id,
        semester: SEMESTER,
        faculty: facultyByKey[s.faculty]?._id,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true }
    );
    console.log(`${existing ? '=' : '+'} subject  ${s.code}  ${s.name}`);
  }

  console.log('\nDone. Faculty accounts use password: faculty123');
  await mongoose.disconnect();
};

run().catch((e) => { console.error(e); process.exit(1); });
