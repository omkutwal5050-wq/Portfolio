import { Router } from 'express';
import { z } from 'zod';
import { ContactDetails } from '../models/contact-details.js';
import { Profile } from '../models/profile.js';
import { Project } from '../models/project.js';
import { Skill } from '../models/skill.js';
import { TimelineItem } from '../models/timeline.js';
import { Message } from '../models/message.js';

const router = Router();

const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
  skill: z.string().trim().optional(),
  category: z.string().trim().optional(),
  status: z.enum(['live', 'in-progress', 'archived']).optional(),
  featured: z.enum(['true', 'false']).optional(),
  q: z.string().trim().max(120).optional(),
}).strict();

const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().max(160).default(''),
  message: z.string().trim().min(1).max(5000),
  website: z.string().max(512).optional(),
}).strict();

const asyncRoute = (handler) => (request, response, next) => {
  Promise.resolve(handler(request, response, next)).catch(next);
};

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function asPlainObject(document) {
  return document?.toObject ? document.toObject() : document;
}

function publicProject(project) {
  const data = asPlainObject(project);
  return {
    ...data,
    skills: (data.skills ?? []).map((skill) => (
      typeof skill === 'object' && skill !== null
        ? { slug: skill.slug, name: skill.name, category: skill.category, color: skill.color }
        : skill
    )),
  };
}

function validEmail(value) {
  const email = typeof value === 'string' ? value.trim() : '';
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : '';
}

function validHttpsUrl(value) {
  if (typeof value !== 'string') return '';
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.toString() : '';
  } catch {
    return '';
  }
}

function publicProfile(profile, contact) {
  const savedProfile = profile ?? {};
  const savedSocials = savedProfile.socials ?? {};
  return {
    ...savedProfile,
    fullName: contact?.Name?.trim() || savedProfile.fullName || 'Om Kutwal',
    email: validEmail(contact?.Gmail) || validEmail(savedProfile.email),
    phone: typeof contact?.Contact === 'string' && contact.Contact.trim()
      ? contact.Contact.trim()
      : savedProfile.phone || '',
    socials: {
      ...savedSocials,
      instagram: validHttpsUrl(contact?.Insta) || validHttpsUrl(savedSocials.instagram),
      facebook: validHttpsUrl(contact?.facebook) || validHttpsUrl(savedSocials.facebook),
      linkedin: validHttpsUrl(contact?.Linkedin) || validHttpsUrl(savedSocials.linkedin),
      youtube: validHttpsUrl(contact?.youtube) || validHttpsUrl(savedSocials.youtube),
      telegram: validHttpsUrl(contact?.Telegram) || validHttpsUrl(savedSocials.telegram),
    },
    availability: savedProfile.availability === 'unspecified'
      ? 'Availability not specified'
      : savedProfile.availability === 'open'
        ? 'Open to opportunities'
        : savedProfile.availability || 'Availability not specified',
  };
}

router.get('/health', (_request, response) => {
  const connected = response.locals.databaseReady;
  response.status(connected ? 200 : 503).json({
    success: connected,
    data: {
      status: connected ? 'ok' : 'database-unavailable',
      uptimeSeconds: Math.floor(process.uptime()),
    },
  });
});

router.get('/profile', asyncRoute(async (_request, response) => {
  const [profile, contact] = await Promise.all([
    Profile.findOne({ key: 'primary' }).select('-_id -__v -key').lean(),
    ContactDetails.findOne().lean(),
  ]);
  response.json({ success: true, data: publicProfile(profile, contact) });
}));

router.get('/projects', asyncRoute(async (request, response) => {
  const query = listQuerySchema.parse(request.query);
  const filter = { visible: true };
  if (query.category) filter.category = query.category;
  if (query.status) filter.status = query.status;
  if (query.featured) filter.featured = query.featured === 'true';
  if (query.skill) {
    const skill = await Skill.findOne({
      $or: [{ slug: query.skill.toLowerCase() }, { name: new RegExp(`^${escapeRegex(query.skill)}$`, 'i') }],
    }).select('_id').lean();
    filter.skills = skill?._id ?? null;
  }
  if (query.q) {
    const search = new RegExp(escapeRegex(query.q), 'i');
    filter.$or = [{ title: search }, { tagline: search }, { description: search }, { category: search }];
  }

  const skip = (query.page - 1) * query.limit;
  const [records, total] = await Promise.all([
    Project.find(filter)
      .sort({ featured: -1, order: 1, createdAt: -1 })
      .skip(skip)
      .limit(query.limit)
      .populate({ path: 'skills', select: 'slug name category color' })
      .lean(),
    Project.countDocuments(filter),
  ]);
  response.json({
    success: true,
    data: records.map(publicProject),
    meta: { page: query.page, limit: query.limit, total },
  });
}));

router.get('/projects/:slug', asyncRoute(async (request, response) => {
  const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).parse(request.params.slug);
  const project = await Project.findOne({ slug, visible: true })
    .populate({ path: 'skills', select: 'slug name category color' })
    .lean();
  if (!project) {
    return response.status(404).json({
      success: false,
      error: { code: 'NOT_FOUND', message: 'That project is not available.' },
    });
  }

  const related = project.skills?.length
    ? await Project.find({ visible: true, slug: { $ne: project.slug }, skills: { $in: project.skills.map((skill) => skill._id) } })
      .sort({ featured: -1, order: 1 })
      .limit(3)
      .select('slug title tagline category status skills colorFrom colorTo')
      .populate({ path: 'skills', select: 'slug name category color' })
      .lean()
    : [];
  response.json({ success: true, data: { ...publicProject(project), related: related.map(publicProject) } });
}));

router.get('/skills', asyncRoute(async (request, response) => {
  const category = z.string().trim().max(80).optional().parse(request.query.category);
  const filter = { visible: true, ...(category ? { category } : {}) };
  const skills = await Skill.find(filter).sort({ category: 1, order: 1, name: 1 }).select('-__v').lean();
  response.json({ success: true, data: skills });
}));

router.get('/skills/:slug', asyncRoute(async (request, response) => {
  const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).parse(request.params.slug);
  const skill = await Skill.findOne({ slug, visible: true }).select('-__v').lean();
  if (!skill) {
    return response.status(404).json({
      success: false,
      error: { code: 'NOT_FOUND', message: 'That skill is not available.' },
    });
  }

  const projects = await Project.find({ visible: true, skills: skill._id })
    .sort({ featured: -1, order: 1 })
    .select('slug title tagline category status colorFrom colorTo')
    .lean();
  response.json({ success: true, data: { ...skill, projects } });
}));

router.get('/timeline', asyncRoute(async (_request, response) => {
  const entries = await TimelineItem.find({ visible: true })
    .sort({ end: -1, date: -1, start: -1, createdAt: -1 })
    .populate({ path: 'skills', select: 'slug name category color' })
    .select('-__v')
    .lean();
  response.json({ success: true, data: entries });
}));

router.get('/search', asyncRoute(async (request, response) => {
  const { q } = z.object({ q: z.string().trim().min(1).max(120) }).parse(request.query);
  const search = new RegExp(escapeRegex(q), 'i');
  const [projects, skills] = await Promise.all([
    Project.find({ visible: true, $or: [{ title: search }, { tagline: search }, { description: search }] })
      .select('slug title tagline category')
      .limit(8)
      .lean(),
    Skill.find({ visible: true, $or: [{ name: search }, { category: search }] })
      .select('slug name category')
      .limit(8)
      .lean(),
  ]);
  response.json({ success: true, data: { projects, skills } });
}));

router.get('/snapshot', asyncRoute(async (_request, response) => {
  const [profile, contact, projects, skills, timeline] = await Promise.all([
    Profile.findOne({ key: 'primary' }).select('-_id -__v -key').lean(),
    ContactDetails.findOne().lean(),
    Project.find({ visible: true })
      .sort({ featured: -1, order: 1, createdAt: -1 })
      .populate({ path: 'skills', select: 'slug name category color' })
      .lean(),
    Skill.find({ visible: true }).sort({ category: 1, order: 1, name: 1 }).select('-__v').lean(),
    TimelineItem.find({ visible: true })
      .sort({ end: -1, date: -1, start: -1, createdAt: -1 })
      .populate({ path: 'skills', select: 'slug name category color' })
      .select('-__v')
      .lean(),
  ]);

  response.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=600');
  response.json({
    success: true,
    data: {
      profile: publicProfile(profile, contact),
      projects: projects.map(publicProject),
      skills,
      timeline,
    },
  });
}));

router.post('/contact', asyncRoute(async (request, response) => {
  const payload = contactSchema.parse(request.body);
  if (payload.website) {
    return response.status(202).json({ success: true, data: { accepted: true } });
  }

  await Message.create({
    name: payload.name,
    email: payload.email,
    subject: payload.subject,
    message: payload.message,
  });
  response.status(201).json({ success: true, data: { accepted: true } });
}));

export default router;
