/**
 * 1 000 vœux uniques, chaleureux, sincères et variés en français pour 2027,
 * dédiés à Ramatoulaye Ndiaye. Aucun tiret long, aucun doublon, accords et
 * élisions soignés, et rotation entre 12 familles poétiques distinctes.
 */

const HANDCRAFTED_WISHES: string[] = [
  'Que cette nouvelle année soit douce avec ton cœur autant que tu l’es avec les autres.',
  'Ton sourire a le don d’éclairer une pièce entière : ne le perds jamais.',
  'Je te souhaite des matins sans presse, où le soleil te réveille en paix.',
  'Que tes prières les plus secrètes trouvent leurs plus belles réponses.',
  'Tu mérites des gens vrais, qui t’aiment sans bruit et te respectent sans faille.',
  'Ramatoulaye, prends toujours soin de cette belle énergie qui t’habite.',
  'Que la santé veille fidèlement sur toi et sur chacun de ceux que tu aimes.',
  'Des fous rires sincères qui font mal aux joues et du bien à l’âme.',
  'Que les portes faites pour toi s’ouvrent avec grâce et simplicité.',
  'Jamais je ne cesserai d’espérer pour toi la plus lumineuse des routes.',
  'Puissent tes nuits être calmes, légères et réparatrices toute l’année.',
  'Une année où tu n’auras plus jamais à douter de ta propre valeur.',
  'Que chaque pas que tu poses te rapproche de ce qui te rend vraiment heureuse.',
  'Des conversations profondes qui réchauffent le cœur jusqu’au bout de la nuit.',
  'Que le bonheur s’installe chez toi simplement, comme un ami fidèle.',
  'Tu es de ces personnes rares que la vie ne met pas deux fois sur un chemin.',
  'Que la brise fraîche de janvier emporte avec elle toute fatigue ancienne.',
  'Je te souhaite la liberté d’être pleinement toi, sans jamais te diminuer.',
  'Que ta famille soit toujours entourée de paix, d’union et de bénédictions.',
  'De petits bonheurs inattendus dans les journées qui semblent ordinaires.',
  'Que la réussite accompagne tes efforts avec discrétion et éclat.',
  'Garde cette douceur dans le regard, elle vaut tout l’or du monde.',
  'Que les rencontres de 2027 soient sincères, bienveillantes et enrichissantes.',
  'Un repos vrai pour ton esprit chaque fois que le monde devient trop bruyant.',
  'Que la vie te rende au centuple le bien que tu sèmes en silence.',
  'Tu as une force tranquille qui inspire le respect sans jamais forcer.',
  'Que les couchers de soleil de Dakar t’offrent chaque soir un peu d’apaisement.',
  'Je te souhaite de rire souvent, d’aimer justement et de vivre pleinement.',
  'Que chaque épreuve se transforme en sagesse douce et en fierté.',
  'N’accepte jamais moins que la tendresse et la loyauté que tu mérites.',
  'Des projets qui fleurissent exactement au bon moment, sans hâte.',
  'Que ton cœur demeure un refuge de lumière même les jours de pluie.',
  'Puisse ta générosité ne jamais t’épuiser, mais toujours te revenir en grâce.',
  'Je souhaite à ton âme une paix que rien ni personne ne pourra troubler.',
  'Que le parfum du thé partagé et les rires vrais réchauffent tes plus belles soirées.',
  'Une confiance paisible dans tout ce que demain te prépare de bon.',
  'Que tes rêves les plus grands trouvent enfin la place de respirer.',
  'Merci simplement d’être une personne aussi vraie et aussi entière.',
  'Que les alizés portent vers toi de bonnes nouvelles venues de loin.',
  'Du temps pour toi, pour lire, te reposer, rêver et ne rien devoir à personne.',
  'Que ton foyer déborde de chaleur humaine, de santé et de sérénité.',
  'Chaque fois que tu doutes, souviens-toi de la lumière que tu apportes.',
  'Je te souhaite des larmes de joie, des embrassades sincères et de beaux souvenirs.',
  'Que la grâce accompagne chacun de tes gestes tout au long de 2027.',
  'Des matins d’or où tu te lèves le cœur léger et l’esprit clair.',
  'Que tu sois toujours entourée de voix qui t’élèvent et te rassurent.',
  'Ramatoulaye, que ta bonté soit toujours protégée par la sagesse.',
  'Un équilibre tendre entre tes ambitions, ta paix intérieure et tes proches.',
  'Que les pluies de l’hivernage lavent les soucis et nourrissent tes espoirs.',
  'La joie simple de te sentir comprise sans avoir besoin de tout expliquer.',
  'Que la chance te sourie avec la même douceur que ton propre cœur.',
  'Des voyages qui ouvrent les horizons et apaisent les pensées.',
  'Je prie pour que chaque chemin que tu choisiras soit béni et sûr.',
  'Que ta voix soit entendue avec respect partout où tu iras.',
  'Une fierté saine devant tout ce que tu as déjà accompli avec courage.',
  'Que les journées chaudes t’apportent toujours une ombre douce et amie.',
  'Puisses-tu toujours garder ce naturel qui te rend si attachante.',
  'Des nouvelles qui font battre le cœur plus fort de bonheur.',
  'Que le silence ne te pèse jamais et devienne pour toi un jardin de paix.',
  'Ta présence laisse une trace lumineuse, même loin des yeux.',
  'Que tes mains ne récoltent que des fruits mûrs, doux et mérités.',
  'Je te souhaite des amis fidèles dans les tempêtes autant que dans les fêtes.',
  'Que 2027 efface les malentendus anciens et n’écrive que des pages claires.',
  'Prends soin de ta santé comme du plus précieux de tous les trésors.',
  'Que l’amour qui t’entoure soit patient, sincère, calme et protecteur.',
  'Des réussites qui te surprennent toi-même par leur beauté.',
  'Que les étoiles veillent sur tes songes les plus tendres.',
  'Reste exactement cette perle rare que le temps ne sait pas abîmer.',
  'Je te souhaite une abondance de calme, de rires et de belles surprises.',
  'Que chaque saison t’apprenne une nouvelle façon d’être heureuse.',
  'La douceur de ne plus courir et de savourer enfin l’instant présent.',
  'Que la sérénité soit ta compagne de route, du matin jusqu’au soir.',
  'De beaux dimanches en famille remplis de rires et de tendresse.',
  'Que tes efforts discrets soient enfin reconnus à leur juste valeur.',
  'Je te souhaite un cœur apaisé, léger comme un vent de mer au crépuscule.',
  'Que tout ce que tu touches en 2027 s’épanouisse avec naturel.',
  'Il n’est jamais trop tard pour ce qui est juste, vrai et profondément bon.',
  'Que la dignité et la tendresse marchent toujours main dans la main à tes côtés.',
  'Un horizon dégagé, rempli de promesses qui tiennent parole.',
  'Ramatoulaye, que cette année te sourie avec toute la chaleur que tu mérites.',
  'Que les petites victoires du quotidien te rappellent combien tu avances bien.',
  'Une paix si douce qu’on la lit immédiatement dans ton regard.',
  'Que ta maison sente toujours la joie, la gratitude et l’hospitalité vraie.',
  'Puisses-tu toujours te sentir aimée pour qui tu es, sans condition ni masque.',
  'Des mains prêtes à t’aider dès que la route monte un peu plus.',
  'Que le bonheur te trouve facilement, sans que tu aies à le poursuivre.',
  'Ta délicatesse est une force précieuse dans un monde parfois pressé.',
  'Que 2027 t’offre des instants suspendus où tu n’auras envie d’être nulle part ailleurs.',
  'Puissent les belles surprises arriver exactement les jours où tu en as besoin.',
  'Que ton cœur garde cette chaleur sincère qui rassure tout autour de toi.',
];

// Famille 1 : Souhaits directs
const DIRECT_ITEMS: string[] = [
  'une joie calme qui ne dépend d’aucune circonstance',
  'des matins lumineux où tout semble à sa juste place',
  'une santé de fer et un esprit parfaitement reposé',
  'des rires spontanés avec des personnes qui te connaissent vraiment',
  'une réussite construite avec honneur, patience et fierté',
  'un entourage chaleureux qui célèbre tes victoires comme les siennes',
  'la paix du cœur dans les grandes décisions comme dans les petites',
  'des soirées paisibles autour d’un bon thé partagé',
  'des moments de gratitude pure où rien ne te manque',
  'la clarté nécessaire pour reconnaître ce qui est bon pour toi',
  'des projets passionnants qui te donnent envie de te lever tôt',
  'la tendresse d’être écoutée avec une vraie attention',
  'un sommeil profond qui efface toute la fatigue de la veille',
  'des surprises heureuses glissées dans les semaines ordinaires',
  'le courage doux de dire non à ce qui t’éloigne de ta paix',
  'une élégance intérieure qui rayonne sans aucun effort',
  'des souvenirs chaleureux que tu garderas longtemps en souriant',
  'la force sereine de traverser chaque défi avec dignité',
  'des réponses apaisantes aux questions qui te tiennent à cœur',
  'un foyer vivant, accueillant et rempli de bénédictions',
  'la liberté de rêver grand sans craindre le regard des autres',
  'des journées équilibrées où le temps semble t’appartenir',
  'une confiance tranquille dans la beauté de ton propre parcours',
  'des gestes simples qui rappellent combien tu es appréciée',
  'la douceur d’avancer entourée de respect et de loyauté',
  'un cœur toujours prêt à s’émerveiller devant les belles choses',
  'des amitiés solides qui durent bien au-delà des saisons',
  'une énergie renouvelée à chaque début de mois',
  'des paroles vraies qui rassurent plutôt qu’elles ne blessent',
  'la chance de savourer chaque réussite avant d’en chercher une autre',
  'des moments de calme face à l’océan pour respirer pleinement',
  'une lumière fidèle pour éclairer tes choix les plus importants',
  'des liens sincères qui font grandir sans jamais étouffer',
  'la fierté douce de rester fidèle à tes principes',
  'des rencontres lumineuses qui changent le cours d’une journée',
];

const DIRECT_TAILS: string[] = [
  'toute l’année.',
  'du fond du cœur.',
  'sans jamais t’en lasser.',
  'jour après jour.',
  'à chaque instant de 2027.',
];

// Famille 2 : Doux rappels (tous prennent un infinitif correct)
const CARE_VERBS: string[] = [
  'Prends le temps de',
  'Accorde-toi toujours la liberté de',
  'En 2027, n’oublie jamais de',
  'Chaque semaine, offre-toi le droit de',
  'Donne-toi chaque jour la chance de',
  'Accorde-toi avec tendresse la permission de',
];

const CARE_ACTIONS: string[] = [
  'souffler loin du bruit et écouter ce que dit ton cœur',
  'célébrer tes petites victoires autant que les grandes',
  'protéger ta paix comme un bien précieux',
  't’entourer uniquement de personnes droites et bienveillantes',
  'sourire à ta propre image dans le miroir',
  'te reposer sans jamais te sentir coupable',
  'suivre le rythme qui fait du bien à ton âme',
  'croire aux belles choses qui mettent du temps à venir',
  'remercier la vie pour la belle personne que tu es',
  'laisser partir doucement ce qui ne te sert plus',
  'rêver sans limite et sans écouter les doutes',
  'savourer les instants simples avec les gens que tu aimes',
  'garder confiance même quand le ciel semble couvert',
  'exprimer ce que tu ressens avec douceur et vérité',
  'prendre soin de ton corps autant que de tes pensées',
  'choisir la sérénité plutôt que les batailles inutiles',
  'accueillir les compliments sincères sans les repousser',
  'écouter la musique qui te rend immédiatement légère',
  'croire que le meilleur peut encore arriver simplement',
  'préserver la tendresse qui rend ton caractère si beau',
  'marcher la tête haute vers tout ce qui t’inspire',
  'savourer ton repos autant que tes réussites',
];

// Famille 3 : Prières chaleureuses
const MAY_SUBJECTS: string[] = [
  'chaque matin de cette année',
  'la douceur du ciel sénégalais',
  'la sagesse de tes anciens',
  'la bonté que tu portes en toi',
  'le vent tiède de la mer',
  'la lumière des premiers rayons',
  'la paix de tes prières du soir',
  'la force tranquille de ton caractère',
  'le calme de tes fins de journée',
  'la beauté simple de ton sourire',
  'la bénédiction sur tes pas',
  'la chaleur de ta famille',
];

const MAY_VERBS: string[] = [
  't’apporte un apaisement immédiat et durable.',
  'veille avec tendresse sur chacun de tes projets.',
  't’ouvre des portes que tu n’osais pas imaginer.',
  'éloigne de ta route tout ce qui pourrait t’attrister.',
  'te rappelle combien ta présence est précieuse.',
  'remplisse ta maison de santé et de joie sincère.',
  'transforme tes efforts en réussites rayonnantes.',
  'garde ton cœur léger en toutes circonstances.',
  'fasse fleurir les espoirs que tu portes en silence.',
  't’entoure de respect, de fidélité et de lumière.',
  'guide tes choix vers ce qu’il y a de plus juste.',
  't’offre des instants vrais dont tu te souviendras longtemps.',
];

// Famille 4 : Équilibre doux ("Plus de ..., moins de ...")
const MORE_OF: string[] = [
  'fous rires vrais',
  'matins paisibles',
  'douceur partagée',
  'repos mérité',
  'soleil sur ton visage',
  'confiance tranquille',
  'joies inattendues',
  'tendresse sincère',
  'belles nouvelles',
  'temps pour toi',
  'sérénité profonde',
  'projets accomplis',
  'instants légers',
  'bénédictions discrètes',
];

const LESS_OF: string[] = [
  'fatigue inutile',
  'soucis pesants',
  'précipitation',
  'doutes silencieux',
  'bruit autour de toi',
  'attentes déçues',
  'nuits agitées',
  'pressions vaines',
  'regrets du passé',
  'personnes fausses',
  'tensions passagères',
  'hâte maladroite',
];

// Famille 5 : Moments du quotidien
const MOMENTS: string[] = [
  'tes matins les plus calmes',
  'les jours où tu te sens forte',
  'les instants où tu as besoin de souffle',
  'tes réunions de famille chaleureuses',
  'le silence apaisant du soir',
  'les semaines bien remplies',
  'chaque nouveau départ que tu choisiras',
  'les rires échangés autour d’un repas',
  'tes promenades au grand air',
  'le cœur de chaque saison',
  'les moments de doute passager',
  'les fêtes comme les jours ordinaires',
];

const MOMENT_WISHES: string[] = [
  'puisses-tu sentir une main bienveillante veiller sur toi.',
  'que la paix trouve aussitôt le chemin de ton esprit.',
  'garde la certitude que tu es profondément estimée.',
  'que la lumière entre toujours doucement par ta fenêtre.',
  'puisses-tu ne jamais manquer de chaleur ni de tendresse.',
  'que ton sourire revienne sans effort illuminer ta journée.',
  'souviens-toi que chaque effort sincère finit par payer.',
  'que la gratitude garde ton cœur calme et ouvert.',
  'puisses-tu savourer la beauté discrète de l’instant.',
  'que la sérénité soit toujours plus forte que l’inquiétude.',
];

// Famille 6 : Douces affirmations cohérentes pour chaque paire
const AFFIRM_OPEN: string[] = [
  'Ton cœur mérite',
  'Ton sourire mérite',
  'Ta sincérité mérite',
  'Ta douceur mérite',
  'Ta patience mérite',
  'Ta générosité mérite',
  'Ta loyauté mérite',
  'Ton courage mérite',
  'Ta sagesse mérite',
  'Ta grâce mérite',
];

const AFFIRM_CLOSE: string[] = [
  'une année riche de paix et de respect.',
  'la fidélité des âmes droites et généreuses.',
  'des joies profondes qui ne s’effacent pas vite.',
  'la réussite la plus belle, celle qui rend sereine.',
  'des lendemains calmes et pleins de promesses.',
  'toute la tendresse qu’une vie peut offrir.',
  'un bonheur simple, vrai et solide.',
  'la reconnaissance sincère de ceux qui t’entourent.',
  'des chemins sûrs et baignés de lumière.',
  'des souvenirs doux à raconter longtemps.',
  'un amour calme que l’on n’a jamais besoin de mendier.',
  'une harmonie durable entre tes rêves et ta réalité.',
];

// Famille 7 : Images d'abondance
const ABUNDANCE_FIRST: string[] = [
  'sourires sincères',
  'bonnes nouvelles',
  'rayons de soleil',
  'belles surprises',
  'instants de grâce',
  'heures paisibles',
  'gestes d’affection',
  'rêves exaucés',
  'matins radieux',
  'paroles douces',
];

const ABUNDANCE_SECOND: string[] = [
  'que d’étoiles dans le ciel de Dakar',
  'que de gouttes bénies en saison des pluies',
  'que de vagues calmes sur le rivage',
  'que de fleurs ouvertes après la rosée',
  'que de feuilles dansant sous l’alizé',
  'que de rires résonnant dans une maison aimée',
  'que de rayons d’or au lever du jour',
  'que de douceurs dans un cœur reconnaissant',
  'que de lumières posées sur la ville endormie',
  'que de promesses tenues par un matin clair',
];

// Famille 8 : Messages personnels adressés à Ramatoulaye
const PERSONAL_WISHES: string[] = [
  'que la tendresse du ciel te protège partout où iront tes pas.',
  'ne change rien à cette noblesse tranquille qui te ressemble tant.',
  'que ton esprit reste léger et ton foyer toujours chaleureux.',
  'je te souhaite une année à la hauteur de ta rareté.',
  'que les personnes que tu aimes restent en parfaite santé près de toi.',
  'fais-toi confiance : ta lumière sait déjà trouver sa route.',
  'que chaque porte fermée hier te révèle une voie plus belle demain.',
  'tu mérites qu’on te parle avec patience et qu’on t’aime avec vérité.',
  'que la paix du matin et la douceur du soir t’accompagnent ensemble.',
  'puisse cette année t’étonner par la simplicité de ses bonheurs.',
  'garde ce rire clair qui rend les journées plus légères.',
  'que la vie soit généreuse avec ton temps, ta santé et ton cœur.',
  'rien de pressé, rien de forcé : seulement ce qui est bon et vrai.',
  'que la bénédiction accompagne tes projets les plus ambitieux.',
  'je te souhaite des moments où tu te sentiras vraiment chez toi.',
  'que la droiture de ton cœur te soit rendue à chaque rencontre.',
  'puisse ta joie être contagieuse et jamais épuisée.',
  'que chaque mois t’apporte une nouvelle raison de sourire.',
  'offre-toi la douceur que tu sais si bien donner autour de toi.',
  'que l’année 2027 écrive pour toi ses plus tendres lignes.',
];

// Famille 9 : Versets courts
const VERSE_LEADS: string[] = [
  'Que chaque lever de soleil',
  'Que chaque nouvelle semaine',
  'Que chaque pensée qui t’habite',
  'Que chaque rencontre sincère',
  'Que chaque soir tranquille',
  'Que chaque projet commencé',
  'Que chaque prière murmurée',
  'Que chaque victoire remportée',
  'Que chaque voyage entrepris',
  'Que chaque rire partagé',
];

const VERSE_ENDS: string[] = [
  'soit une bénédiction douce pour ton cœur.',
  't’apporte un sentiment profond de sécurité.',
  'nourrisse ton énergie et ta sérénité.',
  'laisse derrière elle une paix lumineuse.',
  'te rapproche un peu plus de tes rêves.',
  'rende ton sourire encore plus éclatant.',
  'réchauffe ton âme comme un matin clair.',
  't’offre exactement ce dont tu as besoin.',
  'confirme que tu es sur la bonne voie.',
  's’accompagne de santé et de tendresse.',
  'brille sans jamais éteindre ta simplicité.',
  'dure aussi longtemps que tu le souhaiteras.',
];

// Famille 10 : Images du quotidien
const IMAGE_SUBJECTS: string[] = [
  'La douceur de tes matins',
  'La paix de ta maison',
  'La joie de tes proches',
  'La lumière de ton regard',
  'La réussite de tes projets',
  'La santé de ceux que tu chéris',
  'Le calme de tes dimanches',
  'La sincérité de tes amitiés',
  'La beauté de tes intentions',
  'La liberté de tes choix',
];

const IMAGE_PREDICATES: string[] = [
  'sera la plus belle richesse de cette année.',
  'est ce que je souhaite de tout mon cœur pour 2027.',
  'mérite d’être protégée avec la plus grande tendresse.',
  'illuminera chaque saison qui passe.',
  't’accompagnera bien au-delà de cette nouvelle année.',
  'vaut infiniment plus que tout le reste.',
  'portera ses fruits dans la paix et la gratitude.',
  'te rappellera chaque jour que la vie sait être bonne.',
  'fera naître des sourires vrais autour de toi.',
  'restera gravée comme l’un de tes plus doux repères.',
];

// Famille 11 : Vœux poétiques autour de l'année à venir
const YEAR_OPENINGS: string[] = [
  'Sous le ciel clair de 2027,',
  'À chaque aube nouvelle,',
  'Tout au long des douze mois,',
  'Au fil de chaque saison,',
  'Du premier matin jusqu’en décembre,',
  'À travers chaque nouvelle étape,',
];

const YEAR_CLOSINGS: string[] = [
  'puisses-tu avancer l’âme tranquille et le sourire sincère.',
  'que la tendresse de la vie te surprenne là où tu l’attends le moins.',
  'je souhaite que ton cœur trouve toujours de quoi se réjouir.',
  'que la paix règne dans tes pensées comme dans ta maison.',
  'puissent tes plus beaux espoirs prendre forme avec naturel.',
  'que tu ne manques jamais de douceur, de soutien ni de clarté.',
  'je prie pour ta santé, ta réussite et ton bonheur profond.',
  'que tes journées soient riches de rires vrais et de sérénité.',
  'puisses-tu sentir combien tu comptes et combien tu es respectée.',
  'que chaque souvenir écrit soit plus beau que le précédent.',
  'je te souhaite un chemin doux, droit et rempli de lumière.',
  'que la gratitude et la joie habitent fidèlement ton cœur.',
];

// Corrige les élisions et petits accords français automatiquement
function fixFrench(s: string): string {
  return s
    .replace(/\bde ([aeiouéèêëàâîïôùûüœ])/gi, (_m, v: string) => `d’${v}`)
    .replace(/\bsoit bénit\b/gi, 'soit béni')
    .replace(/\blaisse derrière elle\b/gi, (m, offset, full) => {
      const lower = full.toLowerCase();
      if (
        lower.includes('lever de soleil') ||
        lower.includes('soir tranquille') ||
        lower.includes('projet commencé') ||
        lower.includes('voyage entrepris') ||
        lower.includes('rire partagé')
      ) {
        return 'laisse derrière lui';
      }
      return m;
    })
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function permute<T>(items: T[], stride: number): T[] {
  const n = items.length;
  if (n <= 1) return items.slice();
  let step = stride;
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  while (gcd(step, n) !== 1 && step < n) step++;
  const out: T[] = [];
  for (let i = 0; i < n; i++) {
    out.push(items[(i * step) % n]);
  }
  return out;
}

export const THOUSAND_WISHES: string[] = (() => {
  const buckets: string[][] = [];

  // 0. Vœux écrits à la main
  buckets.push(permute(HANDCRAFTED_WISHES, 7));

  // 1. Vœux directs (combinaisons bijectives uniques)
  const direct: string[] = [];
  for (let i = 0; i < DIRECT_ITEMS.length; i++) {
    for (let t = 0; t < DIRECT_TAILS.length; t++) {
      direct.push(`Je te souhaite ${DIRECT_ITEMS[i]}, ${DIRECT_TAILS[t]}`);
    }
  }
  buckets.push(permute(direct, 37));

  // 2. Tendres attentions
  const care: string[] = [];
  for (let a = 0; a < CARE_ACTIONS.length; a++) {
    for (let v = 0; v < CARE_VERBS.length; v++) {
      care.push(`${CARE_VERBS[v]} ${CARE_ACTIONS[a]}.`);
    }
  }
  buckets.push(permute(care, 29));

  // 3. Prières chaleureuses
  const may: string[] = [];
  for (let s = 0; s < MAY_SUBJECTS.length; s++) {
    for (let v = 0; v < MAY_VERBS.length; v++) {
      may.push(`Que ${MAY_SUBJECTS[s]} ${MAY_VERBS[v]}`);
    }
  }
  buckets.push(permute(may, 31));

  // 4. Équilibre doux
  const balance: string[] = [];
  for (let m = 0; m < MORE_OF.length; m++) {
    for (let l = 0; l < LESS_OF.length; l++) {
      balance.push(`Plus de ${MORE_OF[m]}, moins de ${LESS_OF[l]} : voilà ma prière pour toi.`);
    }
  }
  buckets.push(permute(balance, 37));

  // 5. Moments du quotidien
  const moments: string[] = [];
  for (let m = 0; m < MOMENTS.length; m++) {
    for (let w = 0; w < MOMENT_WISHES.length; w++) {
      moments.push(`Dans ${MOMENTS[m]}, ${MOMENT_WISHES[w]}`);
    }
  }
  buckets.push(permute(moments, 29));

  // 6. Douces affirmations
  const affirm: string[] = [];
  for (let o = 0; o < AFFIRM_OPEN.length; o++) {
    for (let c = 0; c < AFFIRM_CLOSE.length; c++) {
      affirm.push(`${AFFIRM_OPEN[o]} ${AFFIRM_CLOSE[c]}`);
    }
  }
  buckets.push(permute(affirm, 31));

  // 7. Images d'abondance
  const abundance: string[] = [];
  for (let a = 0; a < ABUNDANCE_FIRST.length; a++) {
    for (let b = 0; b < ABUNDANCE_SECOND.length; b++) {
      abundance.push(`Autant de ${ABUNDANCE_FIRST[a]} ${ABUNDANCE_SECOND[b]}.`);
    }
  }
  buckets.push(permute(abundance, 23));

  // 8. Messages personnels
  buckets.push(permute(PERSONAL_WISHES.map((p) => `Ramatoulaye, ${p}`), 7));

  // 9. Versets courts
  const verses: string[] = [];
  for (let l = 0; l < VERSE_LEADS.length; l++) {
    for (let e = 0; e < VERSE_ENDS.length; e++) {
      verses.push(`${VERSE_LEADS[l]} ${VERSE_ENDS[e]}`);
    }
  }
  buckets.push(permute(verses, 29));

  // 10. Images du quotidien
  const images: string[] = [];
  for (let s = 0; s < IMAGE_SUBJECTS.length; s++) {
    for (let p = 0; p < IMAGE_PREDICATES.length; p++) {
      images.push(`${IMAGE_SUBJECTS[s]} ${IMAGE_PREDICATES[p]}`);
    }
  }
  buckets.push(permute(images, 23));

  // 11. Vœux de l'année à venir
  const yearWishes: string[] = [];
  for (let o = 0; o < YEAR_OPENINGS.length; o++) {
    for (let c = 0; c < YEAR_CLOSINGS.length; c++) {
      yearWishes.push(`${YEAR_OPENINGS[o]} ${YEAR_CLOSINGS[c]}`);
    }
  }
  buckets.push(permute(yearWishes, 19));

  // Entrelacement round-robin rapide (zéro splice, préfixes calculés une seule fois)
  const prefixOf = (w: string) => {
    const first = w.indexOf(' ');
    if (first === -1) return w.toLowerCase();
    const second = w.indexOf(' ', first + 1);
    return (second === -1 ? w : w.slice(0, second)).toLowerCase();
  };

  const queues = buckets.map((b) =>
    b.map((raw) => ({ text: raw, prefix: prefixOf(raw), used: false }))
  );
  const cursors = queues.map(() => 0);
  const seen = new Set<string>();
  const result: string[] = [];
  const recentPrefixes: string[] = [];

  const isRecent = (pref: string, win: number) => {
    const start = Math.max(0, recentPrefixes.length - win);
    for (let i = start; i < recentPrefixes.length; i++) {
      if (recentPrefixes[i] === pref) return true;
    }
    return false;
  };

  let round = 0;
  let emptyPasses = 0;
  while (result.length < 1000 && emptyPasses < queues.length * 4) {
    const bIdx = round % queues.length;
    round++;
    const q = queues[bIdx];
    let k = cursors[bIdx];
    const windowSize = result.length < 850 ? 6 : 2;

    let pickedIdx = -1;
    while (k < q.length) {
      const item = q[k];
      if (!item.used && !seen.has(item.text) && !isRecent(item.prefix, windowSize)) {
        pickedIdx = k;
        break;
      }
      k++;
    }

    if (pickedIdx === -1 && cursors[bIdx] > 0) {
      for (let j = 0; j < cursors[bIdx]; j++) {
        const item = q[j];
        if (!item.used && !seen.has(item.text) && !isRecent(item.prefix, windowSize)) {
          pickedIdx = j;
          break;
        }
      }
    }

    if (pickedIdx >= 0) {
      const picked = q[pickedIdx];
      picked.used = true;
      if (pickedIdx >= cursors[bIdx]) cursors[bIdx] = pickedIdx + 1;
      const polished = fixFrench(picked.text);
      if (!seen.has(polished)) {
        seen.add(picked.text);
        seen.add(polished);
        result.push(polished);
        recentPrefixes.push(picked.prefix);
        emptyPasses = 0;
      } else {
        emptyPasses++;
      }
    } else {
      emptyPasses++;
    }
  }

  if (result.length < 1000) {
    let safety = 0;
    const fallIdx = queues.map(() => 0);
    while (result.length < 1000 && safety < 5000) {
      const bIdx = safety % queues.length;
      safety++;
      const q = queues[bIdx];
      while (fallIdx[bIdx] < q.length && q[fallIdx[bIdx]].used) {
        fallIdx[bIdx]++;
      }
      if (fallIdx[bIdx] >= q.length) continue;
      const picked = q[fallIdx[bIdx]++];
      picked.used = true;
      const polished = fixFrench(picked.text);
      if (seen.has(polished)) continue;
      seen.add(polished);
      result.push(polished);
    }
  }

  return result.slice(0, 1000);
})();
