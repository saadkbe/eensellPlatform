import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const MODULE_1_VIDEOS = [
  "https://player.mediadelivery.net/embed/832295/f10ddab4-c832-4fc5-bd15-3ffeea3490a5?autoplay=false&loop=false&muted=false&preload=true&responsive=true",
  "https://player.mediadelivery.net/embed/832295/1fe864a5-255e-44fe-a817-7983a24a9a5e?autoplay=false&loop=false&muted=false&preload=true&responsive=true",
  "https://player.mediadelivery.net/embed/832295/c1f7b154-f8db-40f6-bb8e-4c3e400ba4ed?autoplay=false&loop=false&muted=false&preload=true&responsive=true",
];

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is missing. Add it to .env or pass DATABASE_URL=... before running this script.");
  }

  const pool = new Pool({ connectionString });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });

  try {
    const firstModule = await prisma.module.findFirst({
      orderBy: { order: "asc" },
      include: {
        lessons: {
          orderBy: { order: "asc" },
        },
      },
    });

    if (!firstModule) {
      throw new Error("No modules found in the database.");
    }

    console.log(`Found Module 1: "${firstModule.title}" (${firstModule.id}) with ${firstModule.lessons.length} lessons.`);

    for (let i = 0; i < MODULE_1_VIDEOS.length; i++) {
      const videoUrl = MODULE_1_VIDEOS[i];
      const existingLesson = firstModule.lessons[i];

      if (existingLesson) {
        await prisma.lesson.update({
          where: { id: existingLesson.id },
          data: { videoUrl },
        });
        console.log(`Updated Lesson ${i + 1}: "${existingLesson.title}" -> ${videoUrl}`);
      } else {
        const created = await prisma.lesson.create({
          data: {
            moduleId: firstModule.id,
            title: `Part ${i + 1}`,
            order: i + 1,
            videoUrl,
            isPublished: true,
          },
        });
        console.log(`Created Lesson ${i + 1}: "${created.title}" -> ${videoUrl}`);
      }
    }

    console.log("Module 1 Bunny Stream videos updated successfully.");
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
