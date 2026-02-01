import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // 1. Create or Get Categories
  const categoryData = [
    { name: 'Web Development', slug: 'web-dev' },
    { name: 'Data Science', slug: 'data-science' },
    { name: 'Design', slug: 'design' },
    { name: 'Mobile Development', slug: 'mobile-dev' },
    { name: 'Cloud Computing', slug: 'cloud-computing' },
    { name: 'Cyber Security', slug: 'cyber-security' },
    { name: 'Artificial Intelligence', slug: 'ai-ml' },
    { name: 'Digital Marketing', slug: 'marketing' },
  ];

  const categories = [];
  for (const cat of categoryData) {
    const existing = await prisma.category.findUnique({ where: { slug: cat.slug } });
    if (existing) {
      categories.push(existing);
    } else {
      const created = await prisma.category.create({ data: cat });
      categories.push(created);
    }
  }

  // 2. Create Instructor and Admin
  const hashedPassword = await bcrypt.hash('password123', 12);
  
  let instructor = await prisma.user.findUnique({ where: { email: 'instructor@example.com' } });
  if (!instructor) {
      instructor = await prisma.user.create({
        data: {
          email: 'instructor@example.com',
          name: 'John Instructor',
          password: hashedPassword,
          role: 'INSTRUCTOR',
          bio: 'Senior Software Engineer with 10 years of experience.',
        },
      });
  }

  let admin = await prisma.user.findUnique({ where: { email: 'admin@example.com' } });
  if (!admin) {
      admin = await prisma.user.create({
        data: {
          email: 'admin@example.com',
          name: 'Super Admin',
          password: hashedPassword,
          role: 'ADMIN',
          bio: 'Platform Administrator',
        },
      });
  }

  // 3. Create Courses
  const courseData = [
    {
      title: 'HTML5 & CSS3 Mastery',
      description: 'Build responsive websites from scratch using modern HTML5 and CSS3 techniques including Flexbox and Grid.',
      price: 29.99,
      level: 'BEGINNER',
      duration: '10h 30m',
      learningOutcomes: '["Understand HTML5 structure", "Master CSS Flexbox and Grid", "Build responsive layouts", "Create semantic web pages"]',
      isPublished: true,
      categoryId: categories[0].id,
      thumbnail: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=800&q=60'
    },
    {
      title: 'JavaScript: The Deep Dive',
      description: 'Master JavaScript ES6+, the DOM, asynchronous programming, and modern tooling.',
      price: 49.99,
      level: 'INTERMEDIATE',
      duration: '15h 00m',
      learningOutcomes: '["Understand ES6+ features", "Manipulate the DOM", "Handle asynchronous operations", "Debug JavaScript code"]',
      isPublished: true,
      categoryId: categories[0].id,
      thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=800&q=60'
    },
    {
      title: 'React 18 - Complete Guide',
      description: 'Build dynamic user interfaces with React, Hooks, Redux Toolkit, and React Router.',
      price: 69.99,
      level: 'INTERMEDIATE',
      duration: '22h 15m',
      learningOutcomes: '["React Hooks", "State Management", "Component Patterns", "Performance"]',
      isPublished: true,
      categoryId: categories[0].id,
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=60'
    },
    {
      title: 'Node.js & Express API Development',
      description: 'Learn to build scalable RESTful APIs with Node.js, Express, and MongoDB.',
      price: 59.99,
      level: 'ADVANCED',
      duration: '12h 45m',
      learningOutcomes: '["Backend Architecture", "REST APIs", "Middleware", "Database Integration"]',
      isPublished: true,
      categoryId: categories[0].id,
      thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=800&q=60'
    },
    {
      title: 'Full Stack MERN Bootcamp',
      description: 'Combine MongoDB, Express, React, and Node.js to build a full-stack social media application.',
      price: 99.99,
      level: 'ADVANCED',
      duration: '40h 00m',
      learningOutcomes: '["MERN Stack Integration", "Authentication", "Cloud Deployment", "Production Best Practices"]',
      isPublished: true,
      categoryId: categories[0].id,
      thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60'
    },
    {
      title: 'PostgreSQL & SQL for Beginners',
      description: 'Master relational databases, complex queries, and database design principles.',
      price: 39.99,
      level: 'BEGINNER',
      duration: '8h 20m',
      learningOutcomes: '["SQL Syntax", "Relational Models", "Indexes", "Normalization"]',
      isPublished: true,
      categoryId: categories[1].id,
      thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=60'
    },
    {
      title: 'DevOps: Docker & Kubernetes',
      description: 'Containerize your applications and orchestrate them for production deployment.',
      price: 79.99,
      level: 'ADVANCED',
      duration: '18h 30m',
      learningOutcomes: '["Docker Containers", "Kubernetes Clusters", "CI/CD Pipelines", "Scaling Applications"]',
      isPublished: true,
      categoryId: categories[0].id,
      thumbnail: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=2071&auto=format&fit=crop'
    },
    {
        title: 'Complete Next.js Bootcamp',
        description: 'Learn Next.js 14 from scratch with real-world projects.',
        price: 49.99,
        level: 'INTERMEDIATE',
        duration: '14h 10m',
        learningOutcomes: '["App Router", "Server Components", "SEO Optimization", "Vercel Deployment"]',
        isPublished: true,
        categoryId: categories[0].id,
        thumbnail: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=2070&auto=format&fit=crop'
    },
    {
        title: 'UI/UX Design Essentials',
        description: 'Learn Figma, user research, and prototyping to create beautiful interfaces.',
        price: 34.99,
        level: 'BEGINNER',
        duration: '18h 00m',
        learningOutcomes: '["Figma Mastery", "User Research", "Color Theory", "Prototyping"]',
        isPublished: true,
        categoryId: categories[2].id,
        thumbnail: 'https://images.unsplash.com/photo-1541462608143-0afed437dd78?q=80&w=2070&auto=format&fit=crop'
    },
    {
        title: 'Python for Data Science',
        description: 'Master Python, Pandas, and Matplotlib for data analysis and visualization.',
        price: 54.99,
        level: 'INTERMEDIATE',
        duration: '25h 30m',
        learningOutcomes: '["NumPy & Pandas", "Data Cleaning", "Matplotlib Visualization", "Regression Analysis"]',
        isPublished: true,
        categoryId: categories[1].id,
        thumbnail: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=1974&auto=format&fit=crop'
    },
    {
        title: 'iOS App Development with Swift',
        description: 'Build native iOS applications using Swift and SwiftUI.',
        price: 79.99,
        level: 'INTERMEDIATE',
        duration: '30h 00m',
        learningOutcomes: '["Swift Programming", "SwiftUI Layouts", "Core Data", "App Store Deployment"]',
        isPublished: true,
        categoryId: categories[3].id,
        thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=60'
    },
    {
        title: 'Android Development with Kotlin',
        description: 'Create modern Android apps with Kotlin and Jetpack Compose.',
        price: 74.99,
        level: 'INTERMEDIATE',
        duration: '28h 00m',
        learningOutcomes: '["Kotlin Fundamentals", "Jetpack Compose UI", "Retrofit API", "MVVM Architecture"]',
        isPublished: true,
        categoryId: categories[3].id,
        thumbnail: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=2080&auto=format&fit=crop'
    },
    {
        title: 'AWS Cloud Practitioner',
        description: 'Master the basics of AWS cloud computing and prepare for certification.',
        price: 44.99,
        level: 'BEGINNER',
        duration: '12h 00m',
        learningOutcomes: '["Cloud Concepts", "AWS Services", "Security & Compliance", "Pricing & Support"]',
        isPublished: true,
        categoryId: categories[4].id,
        thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=60'
    },
    {
        title: 'Cyber Security Foundation',
        description: 'Learn the fundamentals of network security, encryption, and threat protection.',
        price: 59.99,
        level: 'BEGINNER',
        duration: '15h 00m',
        learningOutcomes: '["Network Security", "Cryptography", "Ethical Hacking", "Risk Management"]',
        isPublished: true,
        categoryId: categories[5].id,
        thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=60'
    },
    {
        title: 'Machine Learning A-Z',
        description: 'Dive deep into ML algorithms with Scikit-Learn and TensorFlow.',
        price: 89.99,
        level: 'ADVANCED',
        duration: '45h 00m',
        learningOutcomes: '["Supervised Learning", "Neural Networks", "Deep Learning", "Natural Language Processing"]',
        isPublished: true,
        categoryId: categories[6].id,
        thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=60'
    },
    {
        title: 'Digital Marketing Mastery',
        description: 'Master SEO, SEM, Social Media, and Content Marketing.',
        price: 39.99,
        level: 'BEGINNER',
        duration: '20h 00m',
        learningOutcomes: '["Search Engine Optimization", "Google Ads", "Content Strategy", "Email Marketing"]',
        isPublished: true,
        categoryId: categories[7].id,
        thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=60'
    }
  ];

  for (const c of courseData) {
      const existing = await prisma.course.findFirst({ where: { title: c.title } });
      if (!existing) {
          await prisma.course.create({
            data: {
              ...c,
              instructorId: instructor.id,
              modules: {
                create: [
                    {
                        title: 'Introduction',
                        order: 1,
                        lessons: {
                            create: [
                                { title: 'Welcome to the Course', order: 1, type: 'VIDEO', isFree: true, content: 'Welcome video content here' },
                                { title: 'Course Overview', order: 2, type: 'TEXT', content: 'Overview text content here' }
                            ]
                        }
                    }
                ]
              }
            },
          });
      } else {
          await prisma.course.update({
              where: { id: existing.id },
              data: { 
                  thumbnail: c.thumbnail,
                  categoryId: c.categoryId,
                  description: c.description,
                  learningOutcomes: c.learningOutcomes
              }
          });
      }
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
