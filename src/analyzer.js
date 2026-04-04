export const exampleScenarios = [
  'A city is considering using stray dogs in painful medical experiments if it could help create a treatment that saves thousands of people.',
  'A student finds exam answers on a teacher desk and must decide whether to use them to keep a scholarship or refuse because cheating is wrong.',
  'A company wants to drain a wetland to build luxury housing, even though the wetland supports birds, fish, plants, and the balance of the whole ecosystem.'
]

const theoryProfiles = [
  {
    name: 'Anthropocentrism',
    summary: 'Anthropocentrism treats human beings as the main center of moral concern.',
    moralStanding: 'People',
    standingBasis: 'Human interests, human flourishing, and human welfare.',
    keywords: ['human', 'people', 'person', 'community', 'society', 'citizen', 'family', 'worker', 'student', 'patient', 'doctor'],
    emphasisKeywords: ['jobs', 'safety', 'health', 'education', 'public', 'human benefit', 'human welfare'],
    template: 'Anthropocentrism asks how this choice affects human beings first. It is a strong fit here because the scenario focuses on human welfare, social impact, or duties owed primarily to people.',
  },
  {
    name: 'Zoocentrism',
    summary: 'Zoocentrism gives special moral importance to animals, especially sentient or complex animals.',
    moralStanding: 'Complex animals and sentient animals',
    standingBasis: 'Sentience, the ability to feel pleasure and pain, and the capacity to suffer.',
    keywords: ['animal', 'animals', 'dog', 'dogs', 'cat', 'cats', 'bird', 'birds', 'fish', 'whale', 'monkey', 'sentient'],
    emphasisKeywords: ['pain', 'pleasure', 'suffering', 'cruelty', 'hurt', 'feel', 'fear'],
    template: 'Zoocentrism focuses on the interests of animals as feeling beings. It becomes especially relevant when the scenario discusses animal pain, suffering, protection, or the treatment of sentient creatures.',
  },
  {
    name: 'Biocentrism',
    summary: 'Biocentrism says all living things have moral worth, not only humans or animals.',
    moralStanding: 'All living things',
    standingBasis: 'Life itself and the idea that organisms are teleological centers of life with their own good.',
    keywords: ['plant', 'plants', 'tree', 'trees', 'forest', 'species', 'habitat', 'living', 'life', 'organism', 'rare plants'],
    emphasisKeywords: ['growth', 'survival', 'flourish', 'extinction', 'biodiversity'],
    template: 'Biocentrism asks us to respect living beings as beings with their own good. It fits best when the scenario highlights plants, habitats, species survival, or the value of life beyond human use.',
  },
  {
    name: 'Ecocentrism',
    summary: 'Ecocentrism values ecosystems, ecological wholes, and the integrity of nature as a system.',
    moralStanding: 'Ecosystems and ecological communities',
    standingBasis: 'Integrity, stability, and balance of ecosystems, species relations, and the natural whole.',
    keywords: ['ecosystem', 'ecosystems', 'wetland', 'river', 'land', 'climate', 'environment', 'nature', 'ecological', 'soil'],
    emphasisKeywords: ['balance', 'stability', 'interdependence', 'watershed', 'biodiversity'],
    template: 'Ecocentrism looks beyond individual beings and asks how the action affects the health of the whole ecological system. It is especially persuasive when land, wetlands, climate, or ecosystem balance are central.',
  },
  {
    name: 'Utilitarianism',
    summary: 'Utilitarianism judges actions by consequences and seeks the greatest overall good.',
    moralStanding: 'Whoever can experience benefit or harm',
    standingBasis: 'Pleasure, pain, welfare, happiness, suffering, and overall consequences.',
    keywords: ['consequence', 'consequences', 'outcome', 'outcomes', 'benefit', 'harm', 'save', 'help', 'good', 'welfare'],
    emphasisKeywords: ['pleasure', 'pain', 'happiness', 'suffering', 'most', 'greatest', 'overall'],
    template: 'Utilitarianism compares likely outcomes and asks which option produces the best overall result. It stands out when the scenario emphasizes maximizing benefit or reducing suffering.',
  },
  {
    name: 'Deontological',
    summary: 'Deontological ethics judges actions by duties, rules, and moral principles.',
    moralStanding: 'Primarily persons as bearers of duties and claims',
    standingBasis: 'Duty, universal rules, respect for persons, and acting from principle rather than outcome alone.',
    keywords: ['duty', 'rule', 'rules', 'law', 'principle', 'obligation', 'must', 'promise', 'truth', 'lie'],
    emphasisKeywords: ['wrong', 'right', 'cheat', 'steal', 'respect', 'always', 'never'],
    template: 'Deontological ethics asks whether the action follows a moral rule or duty. It is strongest when the case turns on promises, honesty, fairness, or actions that seem wrong even if they might help produce a good outcome.',
  },
  {
    name: 'Virtue',
    summary: 'Virtue ethics focuses on character and on becoming the kind of person who acts well.',
    moralStanding: 'Moral agents shaping character in relation to others',
    standingBasis: 'Character, practical wisdom, virtues, and the habits that express a good life.',
    keywords: ['character', 'virtue', 'kindness', 'honesty', 'courage', 'generous', 'fair', 'integrity', 'wise'],
    emphasisKeywords: ['selfish', 'compassion', 'temperance', 'brave', 'good person'],
    template: 'Virtue ethics asks what a good or excellent person would do in this situation. It becomes compelling when the example highlights character traits such as honesty, courage, compassion, or integrity.',
  },
  {
    name: 'Rights Based',
    summary: 'Rights-based ethics focuses on protecting individuals who have valid claims that should not be violated.',
    moralStanding: 'Rights-holders such as persons and, in some views, animals',
    standingBasis: 'Claims, entitlements, protection from harm, and respect for individual rights.',
    keywords: ['right', 'rights', 'freedom', 'consent', 'privacy', 'property', 'dignity', 'autonomy'],
    emphasisKeywords: ['violate', 'claim', 'entitled', 'protected', 'ownership'],
    template: 'Rights-based ethics asks whether someone has a claim that must be respected. It is especially relevant when the example involves consent, property, liberty, dignity, or protection against being used merely as a means.',
  },
  {
    name: 'Justice Based',
    summary: 'Justice-based ethics focuses on fairness, equality, and how benefits and burdens are distributed.',
    moralStanding: 'People and groups affected by fair or unfair treatment',
    standingBasis: 'Fairness, equality, distribution, desert, and protection against unfair advantage or disadvantage.',
    keywords: ['justice', 'fairness', 'equal', 'equality', 'deserve', 'distribution', 'burden', 'benefit', 'unfair'],
    emphasisKeywords: ['bias', 'discrimination', 'share', 'access', 'inequality'],
    template: 'Justice-based ethics asks whether the situation is fair and whether benefits and burdens are distributed appropriately. It fits when the case involves equality, unfair advantage, social bias, or competing claims about what people deserve.',
  },
]

const moralStandingProfiles = [
  {
    name: 'Self',
    basis: 'Personal interest, self-preservation, or what benefits the individual decision-maker.',
    keywords: ['i ', 'my ', 'me ', 'myself', 'my future', 'my grade', 'my scholarship', 'for myself'],
  },
  {
    name: 'People',
    basis: 'Human welfare, human dignity, relationships, and social well-being.',
    keywords: ['people', 'person', 'human', 'family', 'community', 'student', 'doctor', 'patient', 'citizen'],
  },
  {
    name: 'Complex animals',
    basis: 'Advanced animal sentience, suffering, social bonds, and complex forms of consciousness.',
    keywords: ['dog', 'dogs', 'cat', 'cats', 'whale', 'chimpanzee', 'monkey', 'elephant', 'dolphin'],
  },
  {
    name: 'Animals',
    basis: 'Animal sentience, pleasure, pain, and the ability to suffer or flourish.',
    keywords: ['animal', 'animals', 'bird', 'birds', 'fish', 'cow', 'pig', 'sentient', 'suffering'],
  },
  {
    name: 'All living things',
    basis: 'Life itself, biological flourishing, and each organism as a teleological center of life.',
    keywords: ['plant', 'plants', 'tree', 'trees', 'forest', 'species', 'living', 'life', 'organism'],
  },
  {
    name: 'Non-living things like ecosystems',
    basis: 'Ecosystem integrity, ecological stability, watersheds, climate systems, and environmental wholes.',
    keywords: ['ecosystem', 'wetland', 'river', 'climate', 'soil', 'environment', 'nature', 'land', 'watershed'],
  },
]

/* Counts how many keywords appear in the scenario text. */
function countMatches(text, keywords) {
  return keywords.reduce((score, keyword) => {
    return text.includes(keyword) ? score + 1 : score
  }, 0)
}

/* Collects the strongest matching words so the explanation can stay concrete. */
function getMatchedKeywords(text, keywords) {
  return keywords.filter((keyword) => text.includes(keyword)).slice(0, 4)
}

/* Scores one ethical theory using both core terms and emphasis terms. */
function scoreTheory(text, profile) {
  const coreMatches = getMatchedKeywords(text, profile.keywords)
  const emphasisMatches = getMatchedKeywords(text, profile.emphasisKeywords)
  const score = coreMatches.length * 2 + emphasisMatches.length

  return {
    coreMatches,
    emphasisMatches,
    score,
  }
}

/* Builds a fuller explanation for how an ethical theory applies to the scenario. */
function buildTheoryExplanation(profile, scoreDetails) {
  const matchList = [...scoreDetails.coreMatches, ...scoreDetails.emphasisMatches]

  if (matchList.length === 0) {
    return `${profile.template} In this scenario, it is present mostly as a comparison point rather than the strongest lens.`
  }

  return `${profile.template} The strongest clues are ${matchList.join(', ')}, which connect to ${profile.standingBasis.toLowerCase()}`
}

/* Picks the best-fitting theory by score and gives a beginner-friendly reason. */
function getBestFitTheory(theories) {
  const topTheory = theories[0]

  if (topTheory.score === 0) {
    return {
      name: 'Utilitarianism',
      reason: 'No single theory has strong keyword evidence, so utilitarianism is used as a default starting lens because many beginner moral examples compare likely consequences.',
    }
  }

  return {
    name: topTheory.name,
    reason: `${topTheory.name} is the best fit because the scenario most strongly connects to ${topTheory.standingBasis.toLowerCase()} and it has the highest rules-based match score in this example.`,
  }
}

/* Scores every moral standing category and keeps the strongest one. */
function getMoralStanding(text) {
  const standings = moralStandingProfiles.map((profile) => {
    const matches = getMatchedKeywords(text, profile.keywords)
    return {
      name: profile.name,
      basis: profile.basis,
      matches,
      score: matches.length,
    }
  })

  standings.sort((first, second) => second.score - first.score)
  return {
    best: standings[0].score > 0 ? standings[0] : standings[1],
    all: standings,
  }
}

/* Builds a short map that shows how each theory grounds moral standing. */
function buildStandingMap() {
  return theoryProfiles.map((profile) => {
    return {
      theory: profile.name,
      moralStanding: profile.moralStanding,
      basis: profile.standingBasis,
    }
  })
}

/* Runs the full rules-based ethics analysis for the user scenario. */
export function analyzeScenario(input) {
  const text = input.toLowerCase()

  const theories = theoryProfiles
    .map((profile) => {
      const scoreDetails = scoreTheory(text, profile)

      return {
        name: profile.name,
        score: scoreDetails.score,
        summary: profile.summary,
        moralStanding: profile.moralStanding,
        standingBasis: profile.standingBasis,
        matches: [...scoreDetails.coreMatches, ...scoreDetails.emphasisMatches],
        application: buildTheoryExplanation(profile, scoreDetails),
      }
    })
    .sort((first, second) => second.score - first.score)

  const standingResult = getMoralStanding(text)

  return {
    theories,
    bestFit: getBestFitTheory(theories),
    moralStanding: standingResult.best,
    standingOptions: standingResult.all,
    standingMap: buildStandingMap(),
  }
}
