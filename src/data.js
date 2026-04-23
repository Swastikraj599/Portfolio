// ============================================================
// PORTFOLIO DATA — Edit this file to populate your portfolio
// ============================================================

export const personalInfo = {
  name: 'Swastik Raj',
  title: 'AI Researcher & Engineer',
  subtitle: 'Architecting the Future: Deep Learning & AI Research',
  tagline: 'Where Imperial Precision Meets Neural Intelligence',
  bio: [
    'A researcher and engineer standing at the crossroads of two centuries — one of imperial scientific rigor, one of boundless computational possibility. I dedicate my craft to bridging the chasm between complex AI algorithms and the tangible world they must serve.',
    'My domain of focus is medical imaging — where the stakes are human lives and the tools are neural networks. I architect deep learning systems that see what human eyes cannot, classify what human hands cannot measure, and explain what human intuition cannot articulate.',
    'Trained in the classical traditions of computer science, I deploy modern arsenals of Deep Learning, Explainable AI, and Computer Vision toward problems of genuine consequence.',
  ],
  stats: [
    { value: '1+', label: 'Publications' },
    { value: '∞', label: 'Curiosity' },
    { value: 'XAI', label: 'Speciality' },
  ],
  // Replace with your actual portrait image path: '/portrait.jpg'
  portrait: null,
  links: {
    github: 'https://github.com/YOUR_USERNAME',
    linkedin: 'https://linkedin.com/in/YOUR_USERNAME',
    resume: '/resume.pdf',
    email: 'your.email@example.com',
  },
}

export const skillCategories = [
  {
    label: 'Core Languages',
    skills: [
      { name: 'C++', icon: '⌨', category: 'Systems' },
      { name: 'Java', icon: '☕', category: 'Backend' },
      { name: 'Python', icon: '🐍', category: 'AI / Research' },
    ],
  },
  {
    label: 'Deep Learning & AI',
    skills: [
      { name: 'Deep Learning', icon: '🧠', category: 'Neural Networks' },
      { name: 'Computer Vision', icon: '👁', category: 'Perception' },
      { name: 'Explainable AI', icon: '💡', category: 'Interpretability' },
      { name: 'Medical Imaging', icon: '🏥', category: 'Clinical AI' },
      { name: 'NLP', icon: '💬', category: 'Language' },
    ],
  },
  {
    label: 'Frameworks & Tools',
    skills: [
      { name: 'PyTorch', icon: '🔥', category: 'Framework' },
      { name: 'TensorFlow', icon: '🌊', category: 'Framework' },
      { name: 'Scikit-learn', icon: '📊', category: 'ML' },
      { name: 'OpenCV', icon: '🗃', category: 'Vision' },
      { name: 'MONAI', icon: '🩺', category: 'Medical AI' },
      { name: 'Git', icon: '🌿', category: 'Version Control' },
    ],
  },
]

export const projects = [
  {
    id: 'faithfulx',
    stamp: 'Research · 2024',
    title: 'FaithfulX: Quantitative Evaluation of Explainability Methods for Brain Tumor MRI Classification',
    description:
      'A rigorous quantitative framework benchmarking explainability methods applied to brain tumor classification from MRI scans — bridging clinical trust and neural transparency.',
    tags: ['XAI', 'MRI', 'Brain Tumor', 'PyTorch', 'GradCAM', 'LIME', 'SHAP'],
    overlayDetails:
      'Establishes faithfulness metrics for saliency maps in clinical deep learning. Evaluated LIME, SHAP, GradCAM, and Integrated Gradients against rigorous ground-truth benchmarks on the BraTS dataset.',
    links: {
      paper: '#',   // Replace with actual paper URL
      github: '#',  // Replace with actual GitHub URL
    },
  },
  // Add your additional projects here:
  // {
  //   id: 'project-2',
  //   stamp: 'Project · 2024',
  //   title: 'Your Project Title',
  //   description: 'Your project description.',
  //   tags: ['Tag1', 'Tag2'],
  //   overlayDetails: 'Extended details shown on hover.',
  //   links: { github: '#', demo: '#' },
  // },
]
