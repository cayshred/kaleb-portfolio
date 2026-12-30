import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const [projects,skills,settings,social,tech,services,experience] = await Promise.all([
      prisma.project.findMany({orderBy:[{sortOrder:"asc"},{id:"asc"}]}),
      prisma.skill.findMany({orderBy:[{sortOrder:"asc"},{id:"asc"}]}),
      prisma.siteSetting.findMany(),
      prisma.socialLink.findMany({orderBy:[{sortOrder:"asc"},{id:"asc"}]}),
      prisma.techItem.findMany({orderBy:[{sortOrder:"asc"},{id:"asc"}]}),
      prisma.serviceItem.findMany({orderBy:[{sortOrder:"asc"},{id:"asc"}]}),
      prisma.experienceItem.findMany({orderBy:[{sortOrder:"asc"},{id:"asc"}]}),
    ]);
    return Response.json({
      projects: projects.map(p=>({title:p.title,description:p.description,tags:p.tags.split(",").map(t=>t.trim()).filter(Boolean)})),
      skills: skills.map(s=>({name:s.name,level:s.level})),
      settings: Object.fromEntries(settings.map(s=>[s.key,s.value])),
      social: social.map(s=>({label:s.label,href:s.href,icon:s.icon})),
      tech: tech.map(t=>({name:t.name,icon:t.icon,color:t.color})),
      services: services.map(s=>({title:s.title,description:s.description,tags:s.tags.split(",").map(t=>t.trim()).filter(Boolean),icon:s.icon})),
      experience: experience.map(e=>({period:e.period,title:e.title,place:e.place})),
    });
  } catch { return Response.json({projects:[],skills:[],settings:{},social:[],tech:[],services:[],experience:[]}); }
}
