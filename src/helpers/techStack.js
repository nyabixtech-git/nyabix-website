
const icon = (slug) =>
    `https://cdn.simpleicons.org/${slug}`;

export const technologies = [
    // Frontend
    { name: 'React', category: 'Frontend', logo: icon('react') },
    { name: 'Next.js', category: 'Frontend', logo: icon('nextdotjs') },
    { name: 'Vue', category: 'Frontend', logo: icon('vuedotjs') },
    { name: 'Angular', category: 'Frontend', logo: icon('angular') },
    { name: 'TypeScript', category: 'Frontend', logo: icon('typescript') },
    { name: 'Tailwind CSS', category: 'Frontend', logo: icon('tailwindcss') },

    // Mobile
    { name: 'Flutter', category: 'Mobile', logo: icon('flutter') },
    { name: 'Swift', category: 'Mobile', logo: icon('swift') },
    { name: 'Kotlin', category: 'Mobile', logo: icon('kotlin') },
    { name: 'Expo', category: 'Mobile', logo: icon('expo') },
    { name: 'Firebase', category: 'Mobile', logo: icon('firebase') },
    { name: 'React Native', category: 'Mobile', logo: icon('react') },

    // Backend
    { name: 'Python', category: 'Backend', logo: icon('python') },
    { name: 'Node.js', category: 'Backend', logo: icon('nodedotjs') },
    { name: 'Django', category: 'Backend', logo: icon('django') },
    { name: 'Php', category: 'Backend', logo: icon('php') },
    { name: 'Go', category: 'Backend', logo: icon('go') },
    { name: 'Laravel', category: 'Backend', logo: icon('laravel') },

    // Cloud & Data
    { name: 'AWS', category: 'Cloud & Data', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Aws_logo.svg' },
    { name: 'Azure', category: 'Cloud & Data', logo: 'https://svgl.app/library/azure.svg' },
    { name: 'Google Cloud', category: 'Cloud & Data', logo: icon('googlecloud') },
    { name: 'Docker', category: 'Cloud & Data', logo: icon('docker') },
    { name: 'Kubernetes', category: 'Cloud & Data', logo: icon('kubernetes') },
    { name: 'PostgreSQL', category: 'Cloud & Data', logo: icon('postgresql') },

    // AI & ML
    { name: 'OpenAI', category: 'AI & ML', logo: 'https://svgl.app/library/openai.svg' },
    { name: 'Anthropic', category: 'AI & ML', logo: icon('claude') },
    { name: 'Google Gemini', category: 'AI & ML', logo: icon('googlegemini') },
    // { name: 'Llama', category: 'AI & ML', logo: icon('meta') },
    { name: 'LangChain', category: 'AI & ML', logo: icon('langchain') },
    // { name: 'PyTorch', category: 'AI & ML', logo: icon('pytorch') },
    { name: 'TensorFlow', category: 'AI & ML', logo: icon('tensorflow') },
    { name: 'n8n', category: 'AI & ML', logo: icon('n8n') },

    // SAP
{ name: 'SAP S/4HANA', category: 'SAP', logo: icon('sap') },
{ name: 'SAP BTP', category: 'SAP', logo: icon('sap') },
// { name: 'SAP Fiori', category: 'SAP', logo: icon('sap') },
{ name: 'ABAP', category: 'SAP', logo: icon('sap') },
{ name: 'SAP HANA', category: 'SAP', logo: icon('sap') },
{ name: 'SAPUI5', category: 'SAP', logo: icon('sap') },
// { name: 'SAP CAP', category: 'SAP', logo: icon('sap') },
{ name: 'SAP Integration Suite', category: 'SAP', logo: icon('sap') },
// { name: 'SAP Analytics Cloud', category: 'SAP', logo: icon('sap') },
// { name: 'SAP Build', category: 'SAP', logo: icon('sap') },
];

export const techCategories = [
    'AI & ML',
    'Cloud & Data',
    'Frontend',
    'Backend',
    'Mobile',
    'SAP',
];

export const getTechByCategory = (category) =>
    technologies.filter((tech) => tech.category === category);

export const getTechByName = (name) =>
    technologies.find((tech) => tech.name === name);
