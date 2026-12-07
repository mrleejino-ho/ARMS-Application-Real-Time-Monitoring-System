const grade7RegularSubjects = [
  "English",
  "Filipino",
  "Mathematics",
  "Science",
  "Araling Panlipunan",
  "Values Education / ESP",
  "MAPEH",
  "TLE",
  "Homeroom Guidance",
  "Aral Program",
];

const grade8to10RegularSubjects = [...grade7RegularSubjects];

function section(gradeLevel, strand, name, subjects) {
  return {
    id: `${gradeLevel}-${strand || "regular"}-${name}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
    gradeLevel,
    strand,
    name,
    subjects,
  };
}

export const SCHOOL_CLASS_CATALOG = [
  section(7, "STE", "Galileo Galilei", [
    "English", "Filipino", "Mathematics", "Science", "Araling Panlipunan",
    "Values Education / ESP", "MAPEH", "TLE", "Homeroom Guidance",
    "Aral Program", "Research",
  ]),
  section(7, "STE", "Aristotle", [
    "English", "Filipino", "Mathematics", "Science", "Araling Panlipunan",
    "Values Education / ESP", "MAPEH", "TLE", "Homeroom Guidance",
    "Aral Program", "Research",
  ]),
  section(7, "SPJ", "Jose Palma", [
    "Filipino", "English", "TLE", "Araling Panlipunan", "Values Education",
    "Journalism", "Science", "Mathematics", "MAPEH",
  ]),
  ...["Kamagong", "Molave", "Acacia", "Narra"].map((name) =>
    section(7, "Regular", name, grade7RegularSubjects)
  ),
  section(8, "STE", "Carl Linnaeus", [
    "Science", "Mathematics", "Creative Technology", "Filipino", "English",
    "Araling Panlipunan", "Research", "MAPEH",
  ]),
  section(8, "STE", "Charles Darwin", [
    "English", "Filipino", "Mathematics", "Science", "Araling Panlipunan",
    "Values Education / ESP", "MAPEH", "TLE", "Homeroom Guidance",
    "Aral Program", "Practical Research 2",
  ]),
  section(8, "SPJ", "Jose Rizal", [
    "Filipino", "Journalism II", "Science", "English", "Mathematics", "MAPEH",
    "Araling Panlipunan", "TLE", "Values Education",
  ]),
  ...["Dahlia", "Daffodils", "Marigold", "Sampaguita"].map((name) =>
    section(8, "Regular", name, grade8to10RegularSubjects)
  ),
  section(9, "STE", "Archimedes", [
    "Mathematics", "Science", "English", "Filipino", "TLE", "MAPEH",
    "Araling Panlipunan", "Research",
  ]),
  section(9, "STE", "Albert Einstein", [
    "English", "Filipino", "Mathematics", "Science", "Araling Panlipunan",
    "Values Education / ESP", "MAPEH", "TLE", "Homeroom Guidance",
    "Aral Program",
  ]),
  section(9, "SPJ", "Juan Luna", [
    "Filipino", "Science", "Journalism", "Oral English", "Mathematics",
    "MAPEH", "Araling Panlipunan", "TLE", "Values Education",
  ]),
  ...["Lapu-Lapu", "Emilio Jacinto", "Lopez", "Ponce"].map((name) =>
    section(9, "Regular", name, grade8to10RegularSubjects)
  ),
  section(10, "STE", "Isaac Newton", [
    "Enhanced Science", "Enhanced Mathematics", "Filipino", "Araling Panlipunan",
    "MAPEH", "Creative Technology", "English", "Robotics", "Research",
  ]),
  section(10, "SPJ", "Del Pilar", [
    "Filipino", "TLE", "Values Education", "English", "Science", "Journalism",
    "Mathematics", "MAPEH", "Araling Panlipunan",
  ]),
  ...[
    "Apolinario Mabini",
    "Artemio Ricarte",
    "Andres Bonifacio",
    "Emilio Aguinaldo",
  ].map((name) => section(10, "Regular", name, grade8to10RegularSubjects)),
  section(11, "STEM", "STEM 1 - Gauss (Engineering)", [
    "Filipino", "Life and Career Skills",
    "Pag-aaral sa Kasaysayan at Lipunang Pilipino",
    "Effective Communication / Mabisang Komunikasyon", "General Mathematics",
  ]),
  section(11, "STEM", "STEM 2 - Marie Curie (Medical)", [
    "Life and Career Skills", "General Biology",
    "Pag-aaral sa Kasaysayan at Lipunang Pilipino",
    "Effective Communication / Mabisang Komunikasyon", "General Mathematics",
  ]),
  section(11, "HUMSS", "Plato", [
    "General Mathematics", "Pag-aaral sa Kasaysayan at Lipunang Pilipino",
    "General Science", "Life and Career Skills",
    "Philippine Politics and Governance", "Effective Communication",
  ]),
  section(11, "ABM", "Drucker", [
    "Effective Communication", "Life and Career Skills",
    "Pag-aaral sa Kasaysayan at Lipunang Pilipino", "General Science",
    "General Mathematics", "Basic Accounting",
  ]),
  section(11, "M", "Cleopatra (Beauty Care)", [
    "English", "Life and Career", "Science", "Mathematics", "Kasaysayan",
    "Beauty Care",
  ]),
  section(11, "M", "Ivan Sutherland / Allan Turing", [
    "Pag-aaral sa Kasaysayan at Lipunang Pilipino", "Life and Career Skills",
    "Effective Communication", "General Science", "General Mathematics",
    "Basic Accounting", "Homeroom Guidance", "Aral Program",
  ]),
  section(12, "STEM", "Louis Pasteur", [
    "General Chemistry I", "General Chemistry II", "Filipino",
    "21st Century Literature from the Philippines and the World", "Philosophy",
    "Understanding Culture, Society and Politics", "Research Daily Life",
    "Inquiries, Investigations, and Immersion", "General Physics I",
    "General Physics II", "P.E.",
  ]),
  section(12, "HUMSS", "Thomas Aquinas", [
    "Inquiries, Investigation and Immersion",
    "Trends, Networks and Critical Thinking in the 21st Century",
    "Community Engagement, Citizenship and Solidarity",
    "Understanding Culture, Society and Politics",
    "21st Century Literature from the Philippines and the World",
  ]),
  section(12, "GAS", "Emerson", [
    "21st Century Literature from the Philippines and the World",
    "Community Engagement, Citizenship and Solidarity",
    "Disciplines and Ideas in the Applied Social Sciences",
    "Understanding Culture, Society and Politics",
    "Inquiries, Investigation and Immersion",
  ]),
  section(12, "CSS", "Bill Gates", [
    "Computer Service", "Research",
    "21st Century Literature from the Philippines and the World",
    "Understanding Culture, Society and Politics", "P.E.",
  ]),
  section(12, "ABM", "Elon Musk", [
    "Business Ethics and Responsibility", "Applied Economics",
    "Understanding Culture, Society and Politics", "Research",
    "21st Century Literature from the Philippines and the World", "P.E.",
  ]),
  section(12, "Programming", "Mark Zuckerberg", [
    "Net Technology",
    "21st Century Literature from the Philippines and the World",
    "Understanding Culture, Society and Politics", "Research", "P.E.",
  ]),
  section(12, "Illustration", "Babbage", [
    "Illustration",
    "21st Century Literature from the Philippines and the World",
    "Understanding Culture, Society and Politics", "Research", "P.E.",
  ]),
  section(12, "Cook / Housekeeping", "Must Cook", [
    "Effective Communication / Mabisang Komunikasyon", "Life and Career Skills",
    "Pag-aaral sa Kasaysayan at Lipunang Pilipino", "General Mathematics",
    "General Science", "Housekeeping",
  ]),
];
