const translations = {
  zh: {},
  en: {
    navAbout: 'About', navFocus: 'Focus', navProjects: 'Projects', navContact: 'Contact', eyebrow: 'XIAMEN UNIVERSITY · PHD STUDENT',
    heroHello: "Hi, I'm", heroIntro: 'A PhD student at Xiamen University studying Audio Agents, audio reasoning, and spatial large language models.',
    heroSub: 'Helping intelligent systems listen to complex environments and reason about sound and space.', explore: 'Explore projects', findMe: 'CONTACT',
    aboutKicker: 'ABOUT', aboutTitle: 'From auditory perception<br />to intelligent reasoning.',
    aboutP1: 'I am Chenglin Wu, a PhD student at Xiamen University. My research interests include Audio Agents, audio reasoning, and spatial large language models. I study how intelligent systems can understand complex acoustic scenes and reason with auditory information.',
    aboutP2: 'Here I share selected research projects, papers, and public code. Feel free to explore the work and get in touch.',
    focusKicker: 'FOCUS', focusTitle: 'Research interests', focusLead: 'From sensory input to spatial understanding',
    focus1Title: 'Audio Agents', focus1Text: 'Agents that analyze audio tasks, plan processing steps, and call appropriate tools.',
    focus2Title: 'Audio reasoning', focus2Text: 'Extracting event and scene cues from sound for deeper understanding and judgment.',
    focus3Title: 'Spatial large language models', focus3Text: 'Exploring how language models combine auditory and spatial information to understand real environments.',
    projectsKicker: 'SELECTED WORK', projectsTitle: 'Projects & code', allRepos: 'All repositories', tagAgent: 'Audio Agent', tagAudio: 'Sound localization', tagResearch: 'Research code',
    strixText: 'An intelligent audio enhancement agent for complex distortions in real-world scenarios, using a multimodal language model to plan and invoke expert models.', projectSite: 'Project page', paper: 'Paper',
    cpfcText: 'PyTorch implementation of CPFC for sound source localization.', tvslText: 'A public code repository related to audio-visual sound source localization.',
    projectNote: 'StrixAE paper: Chenglin Wu et al., arXiv:2609.03414 (2026).',
    contactKicker: 'CONNECT', contactTitle: "Let's exchange ideas.", contactText: 'Interested in a project or research topic? Email me at chenglinwu@stu.xmu.edu.cn.',
    visitGitHub: 'Send an email', footer: 'Made with curiosity.', backTop: 'Back to top ↑'
  }
};

const zh = Object.fromEntries([...document.querySelectorAll('[data-i18n]')].map(node => [node.dataset.i18n, node.innerHTML]));
translations.zh = zh;
const button = document.querySelector('#lang-toggle');
function setLanguage(lang) {
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  document.querySelectorAll('[data-i18n]').forEach(node => { node.innerHTML = translations[lang][node.dataset.i18n]; });
  button.textContent = lang === 'en' ? '中' : 'EN';
  button.setAttribute('aria-label', lang === 'en' ? '切换到中文' : 'Switch to English');
  localStorage.setItem('language', lang);
}
button.addEventListener('click', () => setLanguage(document.documentElement.lang === 'en' ? 'zh' : 'en'));
document.querySelector('#year').textContent = new Date().getFullYear();
if (localStorage.getItem('language') === 'en') setLanguage('en');
