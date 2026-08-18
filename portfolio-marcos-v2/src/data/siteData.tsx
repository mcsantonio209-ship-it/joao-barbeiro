import { Monitor, PenTool, Code, ShoppingCart, LayoutTemplate, Zap } from 'lucide-react';

export const personalInfo = {
  name: "Marcos Antônio",
  role: "Web Designer & Front-end Developer",
  description: "Crio experiências digitais modernas, rápidas e focadas em resultados para marcas e pessoas.",
  email: "marcosant.webdesigner@gmail.com", 
  whatsapp: "https://wa.me/5569993566161", 
  instagram: "https://instagram.com/_marcos.antonio___", 
  availability: "DISPONÍVEL PARA NOVOS PROJETOS",
  yearsExperience: "+2",
};

export const techStackIcons = [
  { name: "Figma", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
  { name: "Photoshop", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/photoshop/photoshop-original.svg" },
  { name: "Illustrator", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/illustrator/illustrator-original.svg" },
  { name: "HTML5", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { name: "CSS3", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { name: "JavaScript", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "WordPress", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-original.svg" },
  { name: "Elementor", url: "https://cdn.simpleicons.org/elementor/92003B" },
  { name: "React", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Next.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
  { name: "VS Code", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
  { name: "Git", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { name: "Vercel", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg" },
];

export const contact = {
  whatsapp: "https://wa.me/5569993566161?text=Ol%C3%A1%2C%20Marcos!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20um%20projeto.",
  instagram: "https://instagram.com/_marcos.antonio___",
  email: "marcosant.webdesigner@gmail.com",
};

export const projects = [
  {
    id: 1,
    title: "Estética — Tecnologia e cuidado em cada detalhe",
    category: "SITE INSTITUCIONAL / SAÚDE",
    description: "Site institucional desenvolvido como conceito para uma clínica especializada, com uma experiência moderna, clara e profissional.",
    image: "/projects/project-estetica.png",
    technologies: ["WordPress", "UI/UX", "Design Responsivo"],
    url: null,
    status: "Projeto demonstrativo",
    year: "2024"
  },
  {
    id: 2,
    title: "Iceberg — Estratégia além da superfície",
    category: "SITE INSTITUCIONAL / ESTRATÉGIA",
    description: "Conceito de experiência digital com identidade visual minimalista, criado para transmitir estratégia, profundidade e posicionamento de marca.",
    image: "/projects/iceberg-real.jpg",
    technologies: ["Web Design", "HTML/CSS", "JavaScript"],
    url: null,
    status: "Projeto conceito",
    year: "2024"
  },
  {
    id: 3,
    title: "Órbita — Experiência digital imersiva",
    category: "PORTFÓLIO / DESIGNER",
    description: "Portfólio conceitual com estética espacial e experiência visual imersiva, desenvolvido para apresentar trabalhos de forma moderna e marcante.",
    image: "/projects/project-space.png",
    technologies: ["Web Design", "Animações", "UI/UX"],
    url: null,
    status: "Projeto conceito",
    year: "2025"
  },
  {
    id: 4,
    title: "Quantix — Automação inteligente para negócios",
    category: "PLATAFORMA WEB / AUTOMAÇÃO",
    description: "Conceito de plataforma digital focada em automação, produtividade e organização de processos com uma interface moderna e tecnológica.",
    image: "/projects/project-quantix.png",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    url: null,
    status: "Projeto demonstrativo",
    year: "2026"
  },
];

export const services = [
  {
    id: "01",
    title: "Landing Pages",
    description: "Páginas otimizadas para conversão, perfeitas para lançamentos e captação de leads.",
    icon: LayoutTemplate,
  },
  {
    id: "02",
    title: "Sites Institucionais",
    description: "Sites profissionais que transmitem credibilidade e autoridade para sua empresa.",
    icon: Code,
  },
  {
    id: "03",
    title: "Lojas Virtuais",
    description: "E-commerces rápidos e seguros para você vender seus produtos online.",
    icon: ShoppingCart,
  },
  {
    id: "04",
    title: "Web Design",
    description: "Interfaces bonitas, funcionais e focadas na melhor experiência para o usuário.",
    icon: Monitor,
  },
  {
    id: "05",
    title: "Identidade Visual",
    description: "Criação de marcas fortes e memoráveis que se destacam no mercado.",
    icon: PenTool,
  },
  {
    id: "06",
    title: "Otimização",
    description: "Melhoria de performance e SEO para seu site aparecer nas primeiras páginas do Google.",
    icon: Zap,
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Briefing",
    description: "Entendo suas necessidades e objetivos para traçar a melhor estratégia.",
  },
  {
    number: "02",
    title: "Design",
    description: "Crio layouts incríveis focados em conversão e usabilidade.",
  },
  {
    number: "03",
    title: "Desenvolvimento",
    description: "Transformo o design em um site funcional, rápido e responsivo.",
  },
  {
    number: "04",
    title: "Entrega",
    description: "Seu site no ar, otimizado e pronto para receber visitantes.",
  },
];
