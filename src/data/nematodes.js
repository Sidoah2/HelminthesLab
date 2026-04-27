export const nematodes = [
  {
    id: 1,
    name: "Haemonchus contortus",
    classification: {
      order: "Strongylida",
      family: "Trichostrongylidae"
    },
    description:
      "Hématophage (suceur de sang). La femelle a un aspect de \"poteau de barbier\" (ovaires blancs enroulés autour de l'intestin rouge).",
    dimensions: {
      male: "10-20 mm",
      female: "18-30 mm"
    },
    location: "Caillette (Abomasum)",
    pathogenesis:
      "Anémie sévère, œdème sous-mandibulaire (\"Bottle jaw\"), forte mortalité. Diagnostic par méthode FAMACHA© et coproscopie.",
    treatment:
      "Artemisia herba-alba (Armoise blanche/Chih) et plantes riches en tanins condensés.",
    images: [
      { type: "male", label: "Male", src: "/images/nematodes/1/male.jpg" },
      { type: "female", label: "Female", src: "/images/nematodes/1/female.jpg" },
      { type: "micro", label: "Microscopy", src: "/images/nematodes/1/1-micro.jpg" }
    ]
  },

  {
    id: 2,
    name: "Trichuris ovis",
    classification: {
      order: "Enoplida",
      family: "Trichuridae"
    },
    description:
      "Corps biphasique : les 2/3 antérieurs sont très fins (filiformes) et le 1/3 postérieur est épais.",
    dimensions: {
      male: "50-80 mm",
      female: "50-70 mm"
    },
    location: "Gros intestin (principalement le Cæcum)",
    pathogenesis:
      "Typhlite (inflammation), diarrhée muco-hémorragique. Diagnostic par présence d'œufs en forme de citron avec bouchons polaires.",
    treatment:
      "Extraits de Punica granatum (Grenadier) et Allium sativum (Ail).",
    images: [
      { type: "male", label: "Male", src: "/images/nematodes/2/male.jpg" },
      { type: "female", label: "Female", src: "/images/nematodes/2/female.jpg" }
    ]
  },

  {
    id: 3,
    name: "Teladorsagia circumcincta",
    classification: {
      order: "Strongylida",
      family: "Trichostrongylidae"
    },
    description:
      "Petit ver brun. Les larves s'enkystent dans les glandes gastriques.",
    dimensions: "8 - 12 mm",
    location: "Caillette (Abomasum)",
    pathogenesis:
      "Gastrite hyperplasique (muqueuse en \"cuir de chagrin\"). Perte de poids importante. Diagnostic : pH de la caillette élevé (>4.5).",
    treatment: "Pistacia lentiscus (Lentisque/Derou).",
    images: [
      { type: "und", label: "Specimen", src: "/images/nematodes/3/und-1.jpg" },
      { type: "und", label: "Specimen", src: "/images/nematodes/3/und.jpg" }
    ]
  },

  {
    id: 4,
    name: "Nematodirus filicollis",
    classification: {
      family: "Molineidae"
    },
    description:
      "Partie antérieure très mince. Œufs très résistants au froid des zones steppiques.",
    dimensions: {
      male: "10-15 mm",
      female: "15-20 mm"
    },
    location: "Intestin grêle",
    pathogenesis:
      "Nématodirose (diarrhée profuse et déshydratation chez les agneaux). Diagnostic : Œufs géants (150-180 µm).",
    treatment: "Artemisia campestris (Guertoufa).",
    images: [
      { type: "und", label: "Specimen", src: "/images/nematodes/4/und.jpg" },
    ]
  },

  {
    id: 5,
    name: "Oesophagostomum columbianum",
    classification: {
      family: "Chabertiidae"
    },
    description:
      "Présence d'une boursouflure céphalique (vésicule) à l'extrémité antérieure.",
    dimensions: {
      male: "12-15 mm",
      female: "15-20 mm"
    },
    location: "Gros intestin (Côlon)",
    pathogenesis:
      "Formation de nodules caséeux dans la paroi intestinale. Entrave l'absorption.",
    treatment:
      "Utilisation de plantes immunostimulantes locales.",
    images: [
      { type: "und", label: "Specimen", src: "/images/nematodes/5/und.jpg" }
    ]
  },

  {
    id: 6,
    name: "Trichostrongylus colubriformis",
    classification: {
      family: "Trichostrongylidae"
    },
    description:
      "Ver extrêmement fin et petit, presque invisible à l'œil nu.",
    dimensions: {
      male: "4-6 mm",
      female: "5-7 mm"
    },
    location: "Intestin grêle (Duodénum)",
    pathogenesis:
      "Diarrhée noire (\"Black Scours\"). Atrophie villositaire.",
    treatment:
      "Huiles essentielles de Thymus vulgaris (Thym).",
    images: [
      { type: "und", label: "Specimen", src: "/images/nematodes/6/und.jpg" }
    ]
  },

  {
    id: 7,
    name: "Chabertia ovina",
    classification: {
      family: "Chabertiidae"
    },
    description:
      "Capsule buccale très large et globuleuse dirigée vers le bas.",
    dimensions: {
      male: "13-14 mm",
      female: "17-20 mm"
    },
    location: "Gros intestin (Côlon)",
    pathogenesis:
      "Inflammation et hémorragies localisées. Perte de protéines plasmatiques.",
    treatment:
      "Extraits végétaux riches en saponines.",
    images: [
      { type: "male", label: "Male", src: "/images/nematodes/7/male.jpg" },
      { type: "female", label: "Female", src: "/images/nematodes/7/female.jpg" }
    ]
  },

  {
    id: 8,
    name: "Bunostomum trigonocephalum",
    classification: {
      family: "Ancylostomatidae"
    },
    description:
      "Ver hématophage qui pénètre souvent par la peau (voie percutanée).",
    dimensions: {
      male: "12-17 mm",
      female: "19-26 mm"
    },
    location: "Intestin grêle (Jéjunum)",
    pathogenesis:
      "Anémie sévère, œdèmes, et parfois boiteries.",
    treatment:
      "Huiles essentielles à large spectre (Eucalyptus, Pin).",
    images: [
      { type: "male", label: "Male", src: "/images/nematodes/8/male.jpg" },
      { type: "female", label: "Female", src: "/images/nematodes/8/female.jpg" },
      { type: "diagram", label: "Head Diagram", src: "/images/nematodes/8/tete-1.jpg" },
      { type: "micro", label: "Microscopy Head", src: "/images/nematodes/8/tete-2.jpg" }
    ]
  },
  {
    id: 9,
    name: "Cooperia spp.",
    classification: {
      family: "Cooperiidae"
    },
    description:
      "Petit ver en spirale.",
    dimensions: {
      male: "5-9 mm",
      female: "6-12 mm"
    },
    host: "Sheep",
    location: "Small intestine",
    pathogenesis:
      "Entérite catarrhale.",
    diagnosis:
      "Présence d’œufs dans les selles.",
    images: [
      { type: "male", label: "Male", src: "/images/nematodes/9/male.jpg" },
      { type: "female", label: "Female", src: "/images/nematodes/9/female.jpg" }
    ],
    sources: [
      "Urquhart et al. (1996), Veterinary Parasitology",
      "CDC / Public Health Image Library (PHIL)",
      "World Association for the Advancement of Veterinary Parasitology (WAAVP)"
    ]
  },

  {
    id: 10,
    name: "Trichostrongylus axei",
    classification: {
      family: "Trichostrongylidae"
    },
    description:
      "Très petit nématode multi-hôtes.",
    dimensions: {
      male: "3-5 mm",
      female: "3-5 mm"
    },
    host: "Sheep",
    location: "Abomasum",
    pathogenesis:
      "Gastrite érosive.",
    diagnosis:
      "Observation de la muqueuse gastrique.",
    images: [
      { type: "male", label: "Male", src: "/images/nematodes/10/male.jpg" },
      { type: "female", label: "Female", src: "/images/nematodes/10/female.jpg" }
    ],
    sources: [
      "Urquhart et al. (1996), Veterinary Parasitology",
      "CDC / Public Health Image Library (PHIL)",
      "World Association for the Advancement of Veterinary Parasitology (WAAVP)"
    ]
  },

  {
    id: 11,
    name: "Strongyloides papillosus",
    classification: {
      order: "Rhabditida"
    },
    description:
      "Transmission possible par lait.",
    dimensions: {
      female: "3.5-6 mm"
    },
    host: "Sheep",
    location: "Small intestine",
    pathogenesis:
      "Diarrhée chez les agneaux.",
    diagnosis:
      "Œufs embryonnés dans les selles.",
    images: [
      { type: "male", label: "Male", src: "/images/nematodes/11/male.jpg" },
      { type: "female", label: "Female", src: "/images/nematodes/11/female.jpg" }
    ],
    sources: [
      "Urquhart et al. (1996), Veterinary Parasitology",
      "CDC / Public Health Image Library (PHIL)",
      "World Association for the Advancement of Veterinary Parasitology (WAAVP)"
    ]
  },
  {
    id: 12,
    name: "Skrjabinema ovis",
    classification: {
      family: "Oxyuridae"
    },
    description:
      "Ver à queue pointue. Moins pathogène mais présent dans les bilans.",
    dimensions: {
      male: "3 mm",
      female: "8 mm"
    },
    location: "Gros intestin (Côlon)",
    pathogenesis:
      "Prurit anal léger.",
    treatment:
      "Nettoyage périanal et extraits d'ail.",
    images: [
      { type: "head_male", label: "Male Head", src: "/images/nematodes/12/head_of_male.jpg" },
      { type: "head_female", label: "Female Head", src: "/images/nematodes/12/head_of_female.jpg" }
    ]
  }
];