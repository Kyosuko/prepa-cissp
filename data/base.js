// Données de base : domaines, poids officiels ISC2, faits d'examen vérifiés le 31/12/2026.
var DATA = { cours: {}, mind: {}, q: [], fiches: [], process: [], duels: [], pas: [], videos: [], reseau: null, anglais: null };

DATA.domaines = [
  { d: 1, en: "Security and Risk Management", en27: "Security Governance and Risk Management", fr: "Gouvernance et risques", court: "Risk", p24: 16, p27: 13.6 },
  { d: 2, en: "Asset Security", en27: "Asset Security", fr: "Sécurité des actifs", court: "Assets", p24: 10, p27: 12 },
  { d: 3, en: "Security Architecture and Engineering", en27: "Security Architecture and Engineering", fr: "Architecture et ingénierie", court: "Archi", p24: 13, p27: 12.8 },
  { d: 4, en: "Communication and Network Security", en27: "Communication and Network Security", fr: "Réseaux et communications", court: "Network", p24: 13, p27: 12.8 },
  { d: 5, en: "Identity and Access Management", en27: "Identity and Access Management", fr: "Identités et accès", court: "IAM", p24: 13, p27: 13.6 },
  { d: 6, en: "Security Assessment and Testing", en27: "Security Assessment and Testing", fr: "Évaluation et tests", court: "Testing", p24: 12, p27: 11.2 },
  { d: 7, en: "Security Operations", en27: "Security Operations", fr: "Opérations de sécurité", court: "Operations", p24: 13, p27: 12.8 },
  { d: 8, en: "Software Development Security", en27: "Software Development Security", fr: "Sécurité du développement", court: "Software", p24: 10, p27: 11.2 }
];

// Bascule officielle vers le nouveau programme.
DATA.bascule = "2027-04-15";

DATA.examen = [
  ["Durée", "3 heures maximum, pauses comprises"],
  ["Questions", "100 à 150, dont 25 non notées que tu ne peux pas repérer"],
  ["Format", "Adaptatif (CAT) : pas de retour en arrière possible"],
  ["Seuil", "700 sur 1000. Tu reçois « réussi » ou « échoué », jamais de note"],
  ["Langues", "Anglais, allemand, espagnol, japonais, chinois. Pas de version française"],
  ["Prix", "719,04 € en zone EMEA"],
  ["Reprise", "30 jours après le 1er échec, 60 après le 2e, 90 ensuite. 4 essais max sur 12 mois"],
  ["Expérience", "5 ans dans au moins 2 des 8 domaines (4 ans avec un diplôme en informatique ou une certif de la liste ISC2, raccourcie en avril 2026)"],
  ["Sans l'expérience", "Tu deviens Associate of ISC2 et tu as 6 ans pour la valider"]
];

DATA.sources = [
  ["Programme officiel (2024 et 2027)", "https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline"],
  ["Ce qui change en avril 2027", "https://www.isc2.org/insights/2026/11/cissp-exam-outline-update"],
  ["Règles du test adaptatif", "https://www.isc2.org/certifications/computerized-adaptive-testing"],
  ["Tarifs de l'examen", "https://www.isc2.org/register-for-exam/isc2-exam-pricing"],
  ["Guide de l'IA à l'examen", "https://www.isc2.org/insights/2026/04/isc2-publishes-exam-guidance-ai"],
  ["Expérience et dispense d'un an", "https://www.isc2.org/insights/2026/05/cissp-experiene-waiver-updates"]
];

// Vidéos et ressources gratuites. Les liens s'ouvrent hors de l'appli.
DATA.videos = [
  { d: 0, t: "CISSP Exam Cram : les 8 domaines", par: "Pete Zerger", u: "https://www.youtube.com/watch?v=_nyZhYnCNLA", n: "Le cours complet gratuit le plus recommandé, environ 8 h" },
  { d: 0, t: "Exam Cram : ajouts du programme 2024", par: "Pete Zerger", u: "https://www.youtube.com/watch?v=XZr2wLKdoVc", n: "À voir après le cours complet" },
  { d: 0, t: "Why you will pass the CISSP", par: "Kelly Handerhan", u: "https://www.youtube.com/watch?v=v2Y6Zog8h2A", n: "L'état d'esprit à avoir. À voir au début et la veille" },
  { d: 0, t: "50 CISSP Practice Questions, Master the Mindset", par: "Andrew Ramdayal", u: "https://www.youtube.com/watch?v=qbVY0Cg8Ntw", n: "50 questions décortiquées à voix haute" },
  { d: 0, t: "How to think like a manager", par: "Pete Zerger", u: "https://www.youtube.com/watch?v=vfC9OLsCqgk", n: "Utile surtout si tu viens de la technique" },
  { d: 0, t: "Think like a manager", par: "Gwen Bettwy", u: "https://www.youtube.com/watch?v=8LtRKKtdP3I", n: "Le même sujet avec un autre angle" },
  { d: 0, t: "Série de questions commentées", par: "Prabh Nair", u: "https://www.youtube.com/playlist?list=PL0hT6hgexlYxZWJFIZbOqpkbKCT3u0ILe", n: "Playlist" },
  { d: 1, t: "Aligner la sécurité sur la stratégie", par: "Destination Certification", u: "https://destcert.com/resources/alignment-of-security-function-to-business-strategy-mindmap-cissp-domain-1/" },
  { d: 1, t: "Privacy & Intellectual Property", par: "Destination Certification", u: "https://destcert.com/resources/privacy-and-intellectual-property-mindmap/" },
  { d: 1, t: "Risk Management", par: "Destination Certification", u: "https://destcert.com/resources/risk-management-mindmap/" },
  { d: 2, t: "Asset Classification", par: "Destination Certification", u: "https://destcert.com/resources/asset-classification-mindmap-domain-2/" },
  { d: 3, t: "Models, Secure Design Principles & Frameworks", par: "Destination Certification", u: "https://destcert.com/resources/models-secure-design-principles-and-frameworks-mindmap-domain-3/" },
  { d: 3, t: "Evaluation Criteria", par: "Destination Certification", u: "https://destcert.com/resources/evaluation-criteria-mindmap-domain-3/" },
  { d: 3, t: "Trusted Computing Base", par: "Destination Certification", u: "https://destcert.com/resources/trusted-computing-base-mindmap-cissp-domain-3/" },
  { d: 3, t: "Vulnerabilities in Systems", par: "Destination Certification", u: "https://destcert.com/resources/vulnerabilities-in-systems-mindmap-cissp-domain-3/" },
  { d: 3, t: "Cloud Computing", par: "Destination Certification", u: "https://destcert.com/resources/cloud-mindmap-cissp-domain-3/" },
  { d: 3, t: "Cryptography", par: "Destination Certification", u: "https://destcert.com/resources/cryptography-mindmap-cissp-domain-3/" },
  { d: 3, t: "Digital Signatures, PKI & Key Management", par: "Destination Certification", u: "https://destcert.com/resources/digital-certificates-digital-signatures-pki-mindmap-cissp-domain-3/" },
  { d: 3, t: "Cryptanalysis", par: "Destination Certification", u: "https://destcert.com/resources/cryptanalysis-mindmap-cissp-domain-3/" },
  { d: 3, t: "Physical Security", par: "Destination Certification", u: "https://destcert.com/resources/physical-security-mindmap-cissp-domain-3/" },
  { d: 4, t: "OSI Model", par: "Destination Certification", u: "https://destcert.com/resources/osi-model-mindmap-cissp-domain-4/" },
  { d: 4, t: "Networking", par: "Destination Certification", u: "https://destcert.com/resources/networking-mindmap-cissp-domain-4/" },
  { d: 4, t: "Network Defense", par: "Destination Certification", u: "https://destcert.com/resources/network-defense-mindmap-cissp-domain-4/" },
  { d: 4, t: "Remote Access", par: "Destination Certification", u: "https://destcert.com/resources/remote-access-mindmap-cissp-domain-4/" },
  { d: 5, t: "Access Control", par: "Destination Certification", u: "https://destcert.com/resources/access-control-overview-mindmap-cissp-domain-5/" },
  { d: 5, t: "Single Sign-on & Federated Access", par: "Destination Certification", u: "https://destcert.com/resources/single-sign-on-and-federated-access-mindmap-cissp-domain-5/" },
  { d: 6, t: "Security Assessment and Testing", par: "Destination Certification", u: "https://destcert.com/resources/security-assessment-and-testing-overview-mindmap-cissp-domain-6/" },
  { d: 6, t: "Vulnerability Assessment & Pen Testing", par: "Destination Certification", u: "https://destcert.com/resources/vulnerability-assessment-and-penetration-testing-mindmap-cissp-domain-6/" },
  { d: 6, t: "Logging & Monitoring", par: "Destination Certification", u: "https://destcert.com/resources/logging-monitoring-mindmap-cissp-domain-6/" },
  { d: 7, t: "Investigations", par: "Destination Certification", u: "https://destcert.com/resources/investigations-mindmap-cissp-domain-7/" },
  { d: 7, t: "Incident Response", par: "Destination Certification", u: "https://destcert.com/resources/incident-respones-mindmap-cissp-domain-7/" },
  { d: 7, t: "Malware", par: "Destination Certification", u: "https://destcert.com/resources/malware-mindmap-cissp-domain-7/" },
  { d: 7, t: "Patching & Change Management", par: "Destination Certification", u: "https://destcert.com/resources/patching-change-management-mindmap-cissp-domain-7/" },
  { d: 7, t: "Recovery Strategies", par: "Destination Certification", u: "https://destcert.com/resources/recovery-strategies-mindmap-cissp-domain-7/" },
  { d: 7, t: "Business Continuity Management", par: "Destination Certification", u: "https://destcert.com/resources/business-continuity-management-bcm-mindmap-cissp-domain-7/" },
  { d: 8, t: "Secure Software Development", par: "Destination Certification", u: "https://destcert.com/resources/secure-software-development-mindmap-cissp-domain-8/" },
  { d: 8, t: "Databases", par: "Destination Certification", u: "https://destcert.com/resources/databases-mindmap-cissp-domain-8/" }
];
