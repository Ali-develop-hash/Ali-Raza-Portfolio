
export const heroStats = [
    { label: 'Years Exp.', value: '4+' },
    { label: 'Projects', value: '25+' },
    { label: 'Clients', value: '10+' },
];

export const projects = [
    {
        id: 1,
        title: 'EverydayGuide',
        type: 'Content Platform',
        client: 'Publication',
        year: '2024',
        role: 'Lead Developer',
        description: 'A comprehensive blog platform transforming how users access daily life hacks. Built for high-volume traffic and SEO dominance.',
        challenge: 'The client needed a solution to handle 50k+ daily visitors with sub-second load times while maintaining a media-rich layout.',
        solution: 'Implemented Next.js Static Site Generation (SSG) with aggressive image optimization and edge caching. Resulted in a 99/100 Core Web Vitals score.',
        tech: ['Next.js', 'Tailwind', 'Redis', 'Vercel'],
        link: 'https://everydayguide.blog',
        color: '#FFD700'
    },
    {
        id: 2,
        title: 'AppInsight',
        type: 'Tech Reviews',
        client: 'Tech Media',
        year: '2023',
        role: 'Frontend Architect',
        description: 'A futuristic tech review hub featuring dynamic filtering, dark mode by default, and interactive product comparisons.',
        challenge: 'Users were bouncing due to complex navigation and slow search speeds on the legacy WordPress site.',
        solution: 'Rebuilt using Gatsby and GraphQL. implemented instant search with Algolia and a custom "Compare" engine using React Context.',
        tech: ['Gatsby', 'GraphQL', 'Algolia', 'Framer Motion'],
        link: 'https://appinsight.blog',
        color: '#00E5FF'
    },
    {
        id: 3,
        title: 'CryptoDash',
        type: 'Fintech Dashboard',
        client: 'Startup',
        year: '2023',
        role: 'Full Stack',
        description: 'Real-time cryptocurrency tracking dashboard with live socket updates and portfolio management tools.',
        challenge: 'Displaying live price updates for 100+ assets without freezing the UI.',
        solution: 'Used WebSockets for live data and React Memo to optimize re-renders. Implemented a virtualization list for high performance.',
        tech: ['React', 'Node.js', 'Socket.io', 'Recharts'],
        link: '#',
        color: '#E100FF'
    }
];

export const services = [
    {
        id: 1,
        title: 'Web Application Development',
        price: 'From $2,000',
        description: 'Full-cycle development of complex web apps. I build scalable, secure, and high-performance solutions.',
        deliverables: ['System Architecture', 'Frontend & Backend', 'Database Design', 'Deployment & CI/CD']
    },
    {
        id: 2,
        title: 'Frontend Architecture & Design',
        price: 'From $1,500',
        description: 'Translating Figma designs into pixel-perfect, responsive code with modern animations and interactivity.',
        deliverables: ['React/Next.js Code', 'Component Library', 'Interactive Prototypes', 'Performance Audit']
    },
    {
        id: 3,
        title: 'Performance Optimization',
        price: 'From $800',
        description: 'Speeding up existing applications. I analyze bundles, optimize assets, and fix rendering bottlenecks.',
        deliverables: ['Core Web Vitals Report', 'Code Refactoring', 'Asset Optimization', 'Caching Strategy']
    }
];

export const education = [
    {
        id: 1,
        school: 'Foundation University',
        degree: 'BSc Software Engineering',
        year: '2019 - 2023',
        details: 'Focus on System Design, Algorithms, and Human-Computer Interaction. Graduated with honors.'
    }
];

export const skills = {
    frontend: ['JavaScript (ES6+)', 'TypeScript', 'React.js', 'Next.js', 'Vue.js', 'Three.js'],
    styles: ['Tailwind CSS', 'Styled Components', 'SASS', 'Framer Motion', 'GSAP'],
    backend: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Firebase'],
    tools: ['Figma', 'Git/GitHub', 'Docker', 'AWS', 'Vercel']
};

export const socialLinks = {
    email: 'aaliraza2010@gmail.com',
    github: 'https://github.com/ali-raza',
    linkedin: 'https://linkedin.com/in/ali-raza',
    instagram: 'https://instagram.com/ali_dev'
};
