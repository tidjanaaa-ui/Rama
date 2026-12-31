export const RECIPIENT = {
  fullName: 'Ramatoulaye Ndiaye',
  firstName: 'Ramatoulaye',
  year: 2027,
};

export const IMAGES = {
  heroSealedLetter: '/src/assets/images/hero_sealed_letter_1798692290001.jpg',
  triptychForce: '/src/assets/images/triptych_force_1798692290841.jpg',
  triptychLumiere: '/src/assets/images/triptych_lumiere_1798692292452.jpg',
  triptychRarete: '/src/assets/images/triptych_rarete_1798692291244.jpg',
};

export const ACT_TWO_CONTENT = {
  headline: 'Bienvenue dans l’année 2027, Ramatoulaye',
  message:
    'Avant de tourner la page, je tenais à te déposer des vœux sincères, calmes et droits. Que cette nouvelle année s’ouvre pour toi sous le signe de la paix, du respect et des intentions les plus pures.',
};

export const HERO_CONTENT = {
  title: 'Pour toi, Ramatoulaye Ndiaye',
  lead:
    'Certaines personnes traversent une vie avec une dignité et une lumière si rares qu’elles laissent une trace silencieuse et durable. Cette page a été pensée simplement, avec respect et sincérité, pour accueillir cette année nouvelle.',
};

export const SECRET_MANUSCRIPT = {
  paragraphs: [
    'En écrivant ces lignes, je veux d’abord te parler simplement, sans détour et sans artifice. Nous avons partagé ensemble une histoire vraiment exceptionnelle, de celles qui marquent un cœur par leur sincérité et leur profondeur. Et si je te laisse ce mot ce soir, c’est parce que le temps et la distance m’ont appris à regarder nos moments avec beaucoup d’humilité.',
    'Il y a eu une période où nous nous sommes éloignés, où des choses se sont passées, et je reconnais ma part avec honnêteté. J’ai parfois voulu aller trop vite, j’ai été pressé, et peut être un peu trop envahissant sans laisser assez de place à la patience. Ce que je regrette le plus aujourd’hui, ce n’est pas seulement ce qui a pu nous blesser, c’est de ne pas avoir pris encore plus de temps pour te découvrir vraiment, pour écouter chaque nuance de ce que tu portes en toi.',
    'Parce que je le sais, et je le sais pour avoir vécu ces instants à tes côtés : tu es une femme formidable, extraordinaire et hors du commun. Une femme rare de cette génération, dotée d’une âme pure, d’un cœur immense et de valeurs vraies qui ne se négocient pas. Ta façon de te tenir avec noblesse, ta sensibilité, la finesse de ton esprit et la douceur naturelle de ta présence font de toi quelqu’un que l’on n’oublie jamais.',
    'Je ne t’écris pas pour forcer quoi que ce soit ni pour effacer le passé d’un simple mot. Je saisis simplement l’arrivée de cette nouvelle année pour reconnaître ce que tu vaux avec sincérité, et pour formuler un souhait humble : que si nos chemins continuent de se croiser en 2027, nous puissions y entrer avec des intentions parfaitement pures, laissant au temps le soin de bien faire les choses, tandis que je m’efforcerai chaque jour de faire de mon mieux, avec patience et respect.',
  ],
  refrain:
    'Comme une fleur rare qui s’ouvre sans bruit sous la rosée du matin, ta lumière n’a jamais besoin d’élever la voix pour éclairer une vie entière. Que tu sois toujours protégée, honorée et heureuse, Ramatoulaye.',
  scratchMessage: 'Tu es une perle rare, Ramatoulaye',
  closing: 'Avec tendresse, humilité et sincérité,',
  signature: 'Pour toi, Ramatoulaye',
};

export interface MarginNote {
  id: string;
  marker: string;
  caption: string;
  text: string;
}

export const GRAND_LETTER = {
  sections: [
    {
      body:
        'Il existe des années qui passent simplement au fil du calendrier, et d’autres que l’on accueille avec un recul plus sage. À la porte de 2027, mon envie n’est pas de multiplier les grandes promesses sonores, mais de t’offrir des mots justes, posés et honnêtes. Ceux que l’on écrit quand l’orgueil s’efface et qu’il ne reste que la gratitude.',
      note: {
        id: 'note-1',
        marker: 'I',
        caption: 'Sur la sincérité',
        text: 'Les mots les plus précieux sont ceux qui n’essaient ni de convaincre ni de retenir, mais simplement de dire la vérité avec douceur.',
      },
    },
    {
      body:
        'J’ai eu le privilège de connaître la rareté de ta présence. Au fil des jours passés près de toi, j’ai vu la profondeur de ton cœur, la droiture de tes principes et cette élégance naturelle qui ne doit rien au hasard. Tu fais partie de ces femmes rares dont la bonté reste intacte malgré le bruit du monde, de celles qui inspirent le calme et élèvent tout ce qu’elles touchent.',
      note: {
        id: 'note-2',
        marker: 'II',
        caption: 'Une femme de valeurs',
        text: 'Ce que j’admire chez toi ne se limite pas à un instant : c’est une constance, une pureté d’âme et une vraie noblesse de caractère.',
      },
    },
    {
      body:
        'En regardant en arrière, je mesure combien j’ai parfois manqué de mesure. À vouloir aller trop vite et à craindre de perdre ce que nous vivions, j’ai oublié que les plus belles histoires demandent de l’air, de l’écoute et de la lenteur. Je regrette mes maladresses et cette hâte qui m’a empêché de te connaître encore davantage. Si cette lettre porte un vœu, c’est d’abord celui de la réparation silencieuse et du respect absolu de ton rythme.',
      note: {
        id: 'note-3',
        marker: 'III',
        caption: 'Apprendre la patience',
        text: 'Donner du temps au temps, c’est reconnaître que certaines rencontres méritent des fondations solides et apaisées.',
      },
    },
    {
      body:
        'Alors, pour 2027, je prie pour toi avec un cœur entier. Je te souhaite la santé, la paix dans ton esprit, la réussite dans chacun de tes projets et des sourires qui viennent de loin. Que cette nouvelle année te porte vers tout ce qui t’honore et t’apaise, et qu’elle nous laisse la liberté d’avancer avec des intentions claires et pures. Quoi que le temps décide d’écrire, sache que je garderai toujours pour toi la plus haute estime.',
      note: {
        id: 'note-4',
        marker: 'IV',
        caption: 'Nouveau départ',
        text: 'Entrer en 2027 le cœur léger, droit et bienveillant, sous le ciel étoilé et la douceur des alizés.',
      },
    },
  ],
  closing: 'Bonne et heureuse année 2027, Ramatoulaye. Prends soin de toi.',
};

export const TRIPTYCH_ITEMS = [
  {
    id: 'force',
    roman: 'I',
    title: 'Ta force tranquille',
    subtitle: 'Dignité et constance',
    image: IMAGES.triptychForce,
    alt: 'Océan Atlantique au coucher du soleil sur les roches volcaniques de Dakar',
    description:
      'Comme la côte de Dakar face à l’Atlantique à l’heure dorée, tu portes une force posée qui n’a jamais besoin de bruit pour demeurer inébranlable.',
  },
  {
    id: 'lumiere',
    roman: 'II',
    title: 'Ta lumière intérieure',
    subtitle: 'Douceur et téranga',
    image: IMAGES.triptychLumiere,
    alt: 'Lumière du matin sur des fleurs de jasmin blanc et deux pétales de rose bordeaux sur une coupelle en laiton',
    description:
      'Ta chaleur rappelle les matins clairs où la lumière traverse un voile léger. Elle apaise l’atmosphère et met aussitôt les cœurs en confiance.',
  },
  {
    id: 'rarete',
    roman: 'III',
    title: 'La rareté de ton cœur',
    subtitle: 'Âme pure et valeurs',
    image: IMAGES.triptychRarete,
    alt: 'Rose blanche perlée de rosée sur papier coton artisanal avec un ruban or ancien et bordeaux',
    description:
      'Tu es une femme hors du commun, guidée par des valeurs profondes et une sincérité devenue précieuse. Chaque souvenir vécu avec toi me le rappelle.',
  },
];

export type SenegalSeason =
  | 'Saison sèche'
  | 'Fin de saison sèche'
  | 'Hivernage'
  | 'Fin d’hivernage';

export interface MonthPromise {
  index: number;
  name: string;
  season: SenegalSeason;
  theme: string;
  promise: string;
}

export const TWELVE_MONTHS: MonthPromise[] = [
  {
    index: 0,
    name: 'Janvier',
    season: 'Saison sèche',
    theme: 'La fraîcheur des alizés',
    promise:
      'Sous la douceur calme des alizés de janvier, accueillir cette année nouvelle avec un cœur apaisé et des intentions parfaitement pures.',
  },
  {
    index: 1,
    name: 'Février',
    season: 'Saison sèche',
    theme: 'L’écoute patiente',
    promise:
      'Apprendre à écouter sans hâte ce qui te tient à cœur, avec une attention calme et sans jamais brusquer le cours des choses.',
  },
  {
    index: 2,
    name: 'Mars',
    season: 'Saison sèche',
    theme: 'Le ciel limpide',
    promise:
      'Garder des mots clairs et des intentions transparentes, pour que tu ne doutes jamais du respect sincère que je te porte.',
  },
  {
    index: 3,
    name: 'Avril',
    season: 'Saison sèche',
    theme: 'Le soleil d’or',
    promise:
      'Te souhaiter une confiance lumineuse dans tes études, tes ambitions et tous les chemins que tu choisiras de tracer.',
  },
  {
    index: 4,
    name: 'Mai',
    season: 'Saison sèche',
    theme: 'La douceur des mangues',
    promise:
      'Comme la saison des mangues mûres qui parfume les cours, que ce mois soit rempli de petits bonheurs simples et chaleureux.',
  },
  {
    index: 5,
    name: 'Juin',
    season: 'Fin de saison sèche',
    theme: 'La promesse du renouveau',
    promise:
      'Accueillir la chaleur qui prépare la terre en gardant en soi la sérénité, la mesure et la gratitude des leçons apprises.',
  },
  {
    index: 6,
    name: 'Juillet',
    season: 'Hivernage',
    theme: 'Les premières pluies bénies',
    promise:
      'Que les premières gouttes de l’hivernage lavent les vieilles lourdeurs et fassent éclore des bénédictions durables autour de toi.',
  },
  {
    index: 7,
    name: 'Août',
    season: 'Hivernage',
    theme: 'La profondeur tranquille',
    promise:
      'Quand le ciel se charge et que l’air devient doux après l’averse, laisser au temps le loisir d’affermir ce qui mérite de durer.',
  },
  {
    index: 8,
    name: 'Septembre',
    season: 'Hivernage',
    theme: 'La verdure féconde',
    promise:
      'Admirer le fruit de ta patience et de tes efforts. Tu portes en toi la grâce de celles qui bâtissent calmement et solidement.',
  },
  {
    index: 9,
    name: 'Octobre',
    season: 'Fin d’hivernage',
    theme: 'L’air apaisé',
    promise:
      'Profiter des fins de journée dorées et calmes pour remercier le ciel de la femme exceptionnelle que j’ai eu la chance de croiser.',
  },
  {
    index: 10,
    name: 'Novembre',
    season: 'Saison sèche',
    theme: 'Le retour des alizés',
    promise:
      'Honorer la téranga, la bienveillance et la fidélité aux vraies valeurs dans chaque geste du quotidien, même les plus discrets.',
  },
  {
    index: 11,
    name: 'Décembre',
    season: 'Saison sèche',
    theme: 'La récolte de paix',
    promise:
      'Regarder en arrière avec douceur et constater combien les intentions pures finissent toujours par porter la plus belle lumière.',
  },
];
