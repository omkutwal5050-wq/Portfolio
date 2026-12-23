import { connectDatabase, disconnectDatabase } from './config/database.js';
import { Profile } from './models/profile.js';
import { Skill } from './models/skill.js';

const starterSkills = [
  { slug: 'react', name: 'React', category: 'Frontend', color: '#06b6d4', order: 1 },
  { slug: 'nodejs', name: 'Node.js', category: 'Backend', color: '#a3e635', order: 2 },
  { slug: 'express', name: 'Express', category: 'Backend', color: '#7c3aed', order: 3 },
  { slug: 'mongodb', name: 'MongoDB', category: 'Database', color: '#10b981', order: 4 },
];

async function seed() {
  try {
    await connectDatabase();
    await Profile.updateOne(
      { key: 'primary' },
      {
        $setOnInsert: {
          fullName: 'Om Kutwal',
          headline: 'Full Stack Developer',
          shortBio: 'I’m Om — a full-stack developer and second-year B.Tech CSE student at MIT-ADT University.',
          bio: 'I enjoy building across the stack: shaping clear interfaces, connecting them to dependable services, and learning by making things that work. This portfolio is where I’ll share that journey and the projects behind it.',
          location: 'Pune, India',
          university: 'MIT-ADT University',
          degree: 'B.Tech CSE · Year 2',
          availability: 'unspecified',
          socials: {},
        },
      },
      { upsert: true },
    );
    for (const skill of starterSkills) {
      await Skill.updateOne({ slug: skill.slug }, { $setOnInsert: skill }, { upsert: true });
    }
    console.info('Starter profile and skills are ready. Existing records were preserved.');
  } finally {
    await disconnectDatabase();
  }
}

seed().catch((error) => {
  console.error('Seeding failed:', error.message);
  process.exitCode = 1;
});
