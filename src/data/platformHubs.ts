import { BookOpen, Briefcase, Palette, Search } from 'lucide-react';

export const platformHubs = [
  {
    title: 'Learning Hub',
    description:
      'The Learning Hub makes AI simple and approachable with interactive lessons and personalized study support. Students get instant assessments, tailored plans, and clear explanations that match their pace.',
    icon: BookOpen,
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-500/30',
    href: 'https://www.aireadyschool.com/learning-hub',
  },
  {
    title: 'Creative Hub',
    description:
      'The Creative Hub helps students bring imagination to life through AI-powered storytelling, design, and media creation. From comic strips to films, it offers tools to experiment and express ideas in new formats.',
    icon: Palette,
    color: 'from-purple-500/20 to-pink-500/20',
    borderColor: 'border-purple-500/30',
    href: 'https://www.aireadyschool.com/creative-hub',
  },
  {
    title: 'Project Hub',
    description:
      'The Project Hub gives learners practical experience in coding, app building, and AI model training. Guided tools make experimentation safe and easy, while projects turn ideas into working prototypes.',
    icon: Briefcase,
    color: 'from-orange-500/20 to-amber-500/20',
    borderColor: 'border-orange-500/30',
    href: 'https://www.aireadyschool.com/project-hub',
  },
  {
    title: 'Research Hub',
    description:
      'The Research Hub supports students in exploring topics deeply with AI-powered research assistants and interactive tools. Learners can analyze data, chat with PDFs or videos, and refine their writing.',
    icon: Search,
    color: 'from-green-500/20 to-emerald-500/20',
    borderColor: 'border-green-500/30',
    href: 'https://www.aireadyschool.com/research-hub',
  },
] as const;
