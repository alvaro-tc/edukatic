import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from '../configs/mongodb.js';
import Course from '../models/Course.js';

// Load .env from server/ directory (relative to this file)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

async function createTestCourse() {
  try {
    await connectDB();

    const sampleCourse = {
      courseTitle: 'Curso de Prueba desde Script',
      courseDescription: 'Curso creado por un script de prueba para verificar la conexión y el modelo Course.',
      courseThumbnail: 'default-thumbnail.avif',
      coursePrice: 9.99,
      discount: 0,
      courseContent: [
        {
          chapterId: 'ch_test_1',
          chapterOrder: 1,
          chapterTitle: 'Capítulo de prueba',
          chapterContent: [
            {
              lectureId: 'lec_test_1',
              lectureTitle: 'Lección de prueba',
              lectureDuration: 120,
              lectureUrl: 'https://example.com/video.mp4',
              isPreviewFree: true,
              lectureOrder: 1,
            },
          ],
        },
      ],
      educator: 'educator_test_id',
    };

    const created = await Course.create(sampleCourse);
    console.log('Curso creado correctamente:');
    console.log(created);
    // Exit after a short delay to ensure mongoose logs flush
    setTimeout(() => process.exit(0), 500);
  } catch (err) {
    console.error('Error creando curso de prueba:', err);
    process.exit(1);
  }
}

createTestCourse();
