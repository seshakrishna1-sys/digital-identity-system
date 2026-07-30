export const identityData = {
  profile: { name: 'Alex Morgan', role: 'Computer Science Student', university: 'Northstar University', completion: 78, skills: 12, records: 24 },
  stats: [{ label: 'Documents indexed', value: '24', trend: '+3 this month' }, { label: 'Verified skills', value: '12', trend: 'Across 8 records' }, { label: 'Career milestones', value: '7', trend: '2023 — present' }],
  documents: [
    { id: 1, title: 'Python for Data Science Certificate', category: 'Certification', date: 'May 2023', skills: ['Python', 'Data Analysis'], format: 'PDF', organization: 'Coursera' },
    { id: 2, title: 'Campus Event Analytics Platform', category: 'Project', date: 'Nov 2024', skills: ['React', 'Node.js'], format: 'DOCX', organization: 'Northstar University' },
    { id: 3, title: 'Data Analyst Internship Letter', category: 'Internship', date: 'Jun 2025', skills: ['SQL', 'Tableau'], format: 'PDF', organization: 'Brightline Labs' },
    { id: 4, title: 'AI Portfolio and Case Studies', category: 'Project', date: 'Feb 2026', skills: ['Machine Learning', 'React'], format: 'URL', organization: 'Personal Portfolio' },
    { id: 5, title: 'Current Resume', category: 'Academic', date: 'Mar 2026', skills: ['Python', 'SQL', 'React'], format: 'PDF', organization: 'Alex Morgan' },
  ],
  categories: [{ name: 'Projects', count: 4, icon: 'P' }, { name: 'Skills', count: 12, icon: 'S' }, { name: 'Certifications', count: 3, icon: 'C' }, { name: 'Internships', count: 2, icon: 'I' }, { name: 'Achievements', count: 5, icon: 'A' }, { name: 'Academics', count: 6, icon: 'E' }],
  timeline: [
    { year: 2023, date: 'May 2023', title: 'Python Certification', category: 'Certification', description: 'Earned a Python for Data Science certification with a focus on practical analysis and visualization.', skills: ['Python', 'Data Analysis', 'Pandas'] },
    { year: 2024, date: 'November 2024', title: 'React Project', category: 'Project', description: 'Designed and built a campus event analytics platform to make student engagement easier to understand.', skills: ['React', 'Node.js', 'UI Design'] },
    { year: 2025, date: 'June – August 2025', title: 'Cisco Internship', category: 'Internship', description: 'Supported data-driven reporting initiatives and translated operational data into clear team dashboards.', skills: ['SQL', 'Tableau', 'Data Storytelling'] },
    { year: 2026, date: 'February 2026', title: 'MemoryVerse AI Project', category: 'Project', description: 'Created an AI-powered personal memory workspace that connects notes, context, and meaningful retrieval.', skills: ['Machine Learning', 'React', 'Prompt Design'] },
  ],
}
