export const site = {
  name: "FLUID-AI4EOSC",
  fullName: "FAIR Liquidity Unifying Interoperable Data and AI",
  grant: "101292610",
  email: "aloga@ifca.es",
  coordinator: "Álvaro López García (IFCA, CSIC-UC)",
  cordis: "https://cordis.europa.eu/project/id/101292610",
  linkedin: "https://www.linkedin.com/showcase/fluid-ai4eosc/",
  github: "https://github.com/ai4eosc",
  // the AI4EOSC channel, shared by the whole ecosystem
  youtube: "https://www.youtube.com/@ai4eosc",
  // Contact form. Public by design: create it at web3forms.com with the inbox that must receive the messages.
  // While empty, the form opens the visitor's email app instead.
  web3formsKey: "",
};

export const nav = [
  { href: "/project/", label: "Project" },
  { href: "/use-cases/", label: "Use cases" },
  { href: "/consortium/", label: "Consortium" },
  { href: "/news/", label: "News" },
  { href: "/resources/", label: "Resources" },
  { href: "/contact/", label: "Contact" },
];

export const pillars = [
  {
    gap: "Skills",
    problem: "No shared place to learn and get support for AI on EOSC.",
    title: "EOSC AI/ML Competence Centre",
    text: "Coordinated support, training and resources, so researchers and operators have the skills to use AI/ML tools effectively.",
  },
  {
    gap: "Interoperability",
    problem: "Data and models lack common semantics and technical standards.",
    title: "Unified data and models integration",
    text: "Semantic and technical interoperability that enables effortless reuse and combination across platforms and scientific disciplines.",
  },
  {
    gap: "Accessibility",
    problem: "Platforms remain too complex for non-specialist researchers.",
    title: "Accessible and intuitive platforms",
    text: "Extending AI4EOSC to reduce technical complexity, so researchers can focus on scientific discovery.",
  },
];

export const flow = [
  { title: "FAIR data", text: "Discoverable datasets from EOSC repositories." },
  { title: "AI-ready", text: "Data and models described with shared standards." },
  { title: "Integrate", text: "Interoperable tools and platforms connect them." },
  { title: "Validate", text: "Eight use cases from Research Infrastructures." },
];

export const outcomes = [
  { title: "Data and Models Liquidity framework", text: "Extending FAIR to AI-ready data and models." },
  { title: "Tools and platforms", text: "Lowering the barrier to train and reuse models." },
  { title: "Guidelines and training", text: "Delivered through the Competence Centre." },
  { title: "AI-ready repository blueprint", text: "A trustworthy reference across Research Infrastructures." },
];

// CORDIS order. `logo` is the file name in src/assets/partners.
export const partners = [
  ["csic", "Consejo Superior de Investigaciones Científicas (CSIC)", "Spain", "https://www.csic.es"],
  ["psnc", "Poznań Supercomputing and Networking Center (PSNC)", "Poland", "https://www.psnc.pl"],
  ["kit", "Karlsruhe Institute of Technology (KIT)", "Germany", "https://www.kit.edu"],
  ["iisas", "Institute of Informatics, Slovak Academy of Sciences (IISAS)", "Slovakia", "https://ui.sav.sk"],
  ["lip", "Laboratory of Instrumentation and Experimental Particle Physics (LIP)", "Portugal", "https://www.lip.pt"],
  ["infn", "National Institute for Nuclear Physics (INFN)", "Italy", "https://www.infn.it"],
  ["uva", "University of Amsterdam", "Netherlands", "https://www.uva.nl"],
  ["upv", "Universitat Politècnica de València", "Spain", "https://www.upv.es"],
  ["egi", "EGI Foundation", "Netherlands", "https://www.egi.eu"],
  ["inrae", "INRAE", "France", "https://www.inrae.fr"],
  ["cnrs", "CNRS", "France", "https://www.cnrs.fr"],
  ["ird", "French National Research Institute for Sustainable Development (IRD)", "France", "https://www.ird.fr"],
  ["embl", "European Molecular Biology Laboratory (EMBL)", "Germany", "https://www.embl.org"],
  ["maris", "MARIS", "Netherlands", "https://www.maris.nl"],
  ["euro-bioimaging", "Euro-BioImaging ERIC", "Finland", "https://www.eurobioimaging.eu"],
  ["predictia", "Predictia", "Spain", "https://predictia.es"],
  ["uca", "Université Clermont Auvergne", "France", "https://www.uca.fr"],
  ["rda", "Research Data Alliance Foundation", "United Kingdom", "https://www.rd-alliance.org"],
  ["inria", "Inria", "France", "https://www.inria.fr"],
  ["kth", "KTH Royal Institute of Technology", "Sweden", "https://www.kth.se"],
  ["uc3m", "Universidad Carlos III de Madrid", "Spain", "https://www.uc3m.es"],
  ["ariadne", "ARIADNE Research Infrastructure", "Belgium", "https://ariadne-infrastructure.eu"],
  ["ingv", "National Institute of Geophysics and Volcanology (INGV)", "Italy", "https://www.ingv.it"],
  ["uliege", "University of Liège", "Belgium", "https://www.uliege.be"],
  ["ogs", "National Institute of Oceanography and Applied Geophysics (OGS)", "Italy", "https://www.ogs.it"],
  ["ufz", "Helmholtz Centre for Environmental Research (UFZ)", "Germany", "https://www.ufz.de"],
  ["stu", "Slovak University of Technology in Bratislava", "Slovakia", "https://www.stuba.sk"],
  ["ifremer", "Ifremer", "France", "https://www.ifremer.fr"],
].map(([logo, name, country, url]) => ({ logo, name, country, url }));

export const collaborations = [
  { logo: "ai4eosc", name: "AI4EOSC", url: "https://ai4eosc.eu", text: "The AI platform for EOSC that this project builds on and extends." },
  { logo: "imagine", name: "iMagine", url: "https://www.imagine-ai.eu", text: "AI image analysis for marine and aquatic science." },
  { logo: "ai4life", name: "AI4Life", url: "https://ai4life.eurobioimaging.eu", text: "AI models and tools for bioimaging in the life sciences." },
  { logo: "eosc-arena", name: "EOSC-ARENA", url: "https://arena.ai4eosc.eu", text: "A sister project bringing AI agents to the same platform." },
];
