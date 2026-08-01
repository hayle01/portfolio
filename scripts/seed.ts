// Seeds only content that is directly verified in CLAUDE.md / the supplied
// CV — no invented employers, dates, exam results, or scores (CLAUDE.md
// §18). Certificates, recommendations, and blog posts are intentionally
// left empty: none exist yet, and the public site already has editorial
// empty states for each. Run with: npm run seed (requires MONGODB_URI).
import { MongoClient } from "mongodb";

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI is not set.");
    process.exit(1);
  }

  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db();
  const now = new Date();

  await db.collection("profile").updateOne(
    {},
    {
      $set: {
        name: "Warsame Mohamed Kahiye",
        role: "Accounting & Finance Professional",
        location: "Mogadishu, Somalia",
        availability: "Available",
        statement:
          "I help organisations maintain accurate financial records, improve accounting processes, and turn financial information into dependable operational insight.",
        capabilities: [
          {
            title: "Financial reporting",
            description: "Monthly and annual statements.",
          },
          {
            title: "ERP accounting systems",
            description: "Configuration, migration, and support.",
          },
          {
            title: "Reconciliation",
            description: "Banks, customers, and suppliers.",
          },
          {
            title: "Budget control",
            description: "Tracking, allocation, and variance review.",
          },
          {
            title: "Internal controls",
            description: "Process accuracy and audit readiness.",
          },
        ],
        updatedAt: now,
      },
    },
    { upsert: true }
  );

  const experiences = db.collection("experiences");
  await experiences.deleteMany({});
  await experiences.insertMany([
    {
      role: "Accounting & ERP Specialist",
      organization: "Hegan Technology",
      startDate: new Date("2025-01-01"),
      isCurrent: true,
      location: "Mogadishu, Somalia",
      summary:
        "Accounting and ERP systems specialist supporting financial configuration, implementation, and client training.",
      responsibilities: [],
      skillTags: [],
      displayOrder: 0,
      isPublished: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      role: "Finance Assistant",
      organization: "Nomadic Assistance for Peace and Development",
      startDate: new Date("2024-01-01"),
      endDate: new Date("2025-01-01"),
      isCurrent: false,
      location: "Mogadishu, Somalia",
      summary: "Finance assistant supporting day-to-day financial operations.",
      responsibilities: [],
      skillTags: [],
      displayOrder: 1,
      isPublished: true,
      createdAt: now,
      updatedAt: now,
    },
  ]);

  const education = db.collection("education");
  await education.deleteMany({});
  await education.insertMany([
    {
      title: "ACCA Qualification",
      institution: "ACCA",
      startDate: new Date("2025-01-01"),
      status: "Part-Qualified · Skills Level",
      displayOrder: 0,
      isPublished: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      title: "ACCA Diploma in Accounting and Business",
      institution: "ACCA",
      startDate: new Date("2025-01-01"),
      endDate: new Date("2025-12-31"),
      status: "Completed",
      displayOrder: 1,
      isPublished: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      title: "BSc in Accounting and Finance",
      institution: "Somali National University",
      startDate: new Date("2021-01-01"),
      endDate: new Date("2026-12-31"),
      status: "In progress",
      displayOrder: 2,
      isPublished: true,
      createdAt: now,
      updatedAt: now,
    },
  ]);

  const accaExams = db.collection("accaExams");
  await accaExams.deleteMany({});
  await accaExams.insertOne({
    title: "Financial Management",
    code: "FM",
    journeyOrder: 9,
    stage: "Applied Skills",
    status: "in-progress",
    showScore: false,
    isPublished: true,
    displayOrder: 0,
    createdAt: now,
    updatedAt: now,
  });

  console.log("Seed complete.");
  await client.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
