export const ROLES = {
  SUPER_ADMIN: "super_admin",
  ADMIN: "admin",
  TEACHER: "teacher",
};

export const initialSchools = [
  {
    id: "1",
    name: "15-son maktab",
    address: "Toshkent, Chilonzor tumani",
    adminName: "Karimov Alisher",
    adminEmail: "admin@school15.uz",
    adminPassword: "school123",
    classesCount: 12,
    teachersCount: 28,
    status: "active",
    entryStatus: "open",
  },
  {
    id: "2",
    name: "42-son maktab",
    address: "Toshkent, Yunusobod tumani",
    adminName: "Saidova Nilufar",
    adminEmail: "admin@school42.uz",
    adminPassword: "school123",
    classesCount: 8,
    teachersCount: 18,
    status: "active",
    entryStatus: "open",
  },
  {
    id: "3",
    name: "7-son maktab",
    address: "Samarqand, markaz",
    adminName: "Rahimov Bobur",
    adminEmail: "admin@school7.uz",
    adminPassword: "school123",
    classesCount: 10,
    teachersCount: 22,
    status: "blocked",
    entryStatus: "closed",
  },
];

export const initialTeachers = [
  {
    id: "1",
    firstName: "Dilnoza",
    lastName: "Karimova",
    subject: "Matematika",
    classId: "6A",
    email: "dilnoza@school15.uz",
    password: "teacher123",
  },
  {
    id: "2",
    firstName: "Jasur",
    lastName: "Toshmatov",
    subject: "Ingliz tili",
    classId: "6A",
    email: "jasur@school15.uz",
    password: "teacher123",
  },
  {
    id: "3",
    firstName: "Malika",
    lastName: "Yusupova",
    subject: "Fizika",
    classId: "7B",
    email: "malika@school15.uz",
    password: "teacher123",
  },
  {
    id: "4",
    firstName: "Otabek",
    lastName: "Nazarov",
    subject: "Kimyo",
    classId: "8A",
    email: "otabek@school15.uz",
    password: "teacher123",
  },
];

export const classes = ["5A", "5B", "6A", "6B", "7A", "7B", "8A", "8B", "9A", "9B"];

export const subjects = [
  "Matematika",
  "Ingliz tili",
  "Fizika",
  "Kimyo",
  "Biologiya",
  "Ona tili",
  "Tarix",
  "Geografiya",
];

export const initialReminders = [
  {
    id: "1",
    classId: "6A",
    teacherId: "2",
    teacherName: "Jasur Toshmatov",
    subject: "Ingliz tili",
    datetime: "2026-05-21T10:00",
    completed: false,
    message: "Siz bugun 10:00 da 6A sinfida Ingliz tili darsiga tahlil uchun kirishingiz kerak",
  },
  {
    id: "2",
    classId: "7B",
    teacherId: "3",
    teacherName: "Malika Yusupova",
    subject: "Fizika",
    datetime: "2026-05-20T14:00",
    completed: true,
    message: "7B sinfida Fizika darsi tahlili bajarildi",
  },
];

export const initialFeedback = [
  {
    id: "1",
    from: "Dilnoza Karimova",
    lesson: "6A — Matematika",
    message: "Dars juda tushunarli o'tkazildi. O'quvchilar faol ishtirok etdi.",
    timestamp: "2026-05-20T11:30",
  },
  {
    id: "2",
    from: "Malika Yusupova",
    lesson: "7B — Fizika",
    message: "Yangi metodika qo'llanildi, natija yaxshi.",
    timestamp: "2026-05-19T15:45",
  },
];

export const SUPER_ADMIN_CREDENTIALS = {
  email: "superadmin@maktab.uz",
  password: "admin123",
};
