export const exampleScenarios = [
  'A regional government wants to clear part of an old-growth forest for a mining project that promises jobs and energy infrastructure, but the area shelters endangered species, stores carbon, and is sacred to nearby Indigenous communities.',
  'A coastal city is considering a seawall and tourism expansion that would protect waterfront businesses while destroying wetlands that buffer storms, support migratory birds, and filter pollution for future generations.',
  'A university research team proposes intensive pesticide testing on farm plots to raise crop yields, even though nearby pollinators, soil health, and long-term biodiversity may be harmed.'
]

export const scenarioTags = [
  'Habitat destruction',
  'Pollution',
  'Species harm',
  'Extraction',
  'Conservation',
  'Climate',
  'Agriculture',
  'Development',
  'Biodiversity',
  'Animal suffering',
  'Ecosystem collapse',
  'Indigenous concerns',
  'Long-term sustainability',
]

export const glossaryEntries = [
  {
    term: 'Anthropocentrism',
    summary: 'A human-centered view that gives primary moral weight to human welfare, security, and flourishing.',
    detail: 'In environmental ethics, anthropocentrism often defends preservation when ecosystems matter for public health, livelihood, cultural continuity, or the well-being of future human communities.',
  },
  {
    term: 'Biocentrism',
    summary: 'The view that living beings possess intrinsic worth beyond their usefulness to humans.',
    detail: 'Biocentrism broadens moral concern to plants, animals, and organisms generally, asking whether a decision damages life that has its own good, interests, or capacity to flourish.',
  },
  {
    term: 'Ecocentrism',
    summary: 'A holistic theory that values ecological communities, species relationships, and the integrity of whole systems.',
    detail: 'Ecocentrism emphasizes land health, biodiversity, resilience, and interdependence. It often criticizes actions that fragment habitats or destabilize ecosystems, even when humans or individual organisms benefit in the short term.',
  },
  {
    term: 'Deep ecology',
    summary: 'A more radical environmental view that challenges human dominance and calls for profound respect for the natural world.',
    detail: 'Deep ecology asks people to see themselves as members of the wider biotic community rather than masters of it, often supporting restraint, simplicity, and reduced ecological domination.',
  },
  {
    term: 'Land ethic',
    summary: 'A framework associated with Aldo Leopold that evaluates actions by whether they preserve the integrity, stability, and beauty of the biotic community.',
    detail: 'The land ethic is one of the clearest expressions of ecocentric thinking. It treats soil, waters, plants, and animals as part of a moral community rather than as mere property or resource stock.',
  },
  {
    term: 'Intrinsic value',
    summary: 'Value something has in itself, not merely because it is useful to someone else.',
    detail: 'Environmental debates often turn on whether forests, species, wetlands, or individual organisms matter only instrumentally or whether they deserve respect in their own right.',
  },
  {
    term: 'Instrumental value',
    summary: 'Value something has because it serves a further purpose or benefit.',
    detail: 'Anthropocentric reasoning often highlights instrumental value when an ecosystem is defended because it provides food, clean water, climate stability, recreation, or economic security for humans.',
  },
  {
    term: 'Speciesism',
    summary: 'The unjustified prioritizing of one species over others simply because of species membership.',
    detail: 'The concept is often used to criticize moral frameworks that discount animal suffering or nonhuman interests without adequate reason.',
  },
  {
    term: 'Sustainability',
    summary: 'Meeting present needs without undermining the ecological conditions future generations depend on.',
    detail: 'A sustainability lens highlights cumulative impacts, resource depletion, resilience, and whether short-term development gains create long-term environmental losses.',
  },
  {
    term: 'Ecological integrity',
    summary: 'The health of an ecosystem understood through its structure, function, resilience, and relationships.',
    detail: 'When integrity is damaged, the concern is not only injury to individual organisms but disruption to the larger patterns that allow the system to sustain life over time.',
  },
]

const signalDefinitions = [
  {
    key: 'humanBenefit',
    label: 'Human benefit',
    description: 'The scenario emphasizes jobs, safety, health, infrastructure, economic growth, or direct human advantage.',
    keywords: ['jobs', 'job', 'economy', 'economic', 'housing', 'homes', 'development', 'business', 'industry', 'infrastructure', 'energy', 'safety', 'health', 'public', 'livelihood', 'benefit', 'profit', 'tourism', 'scholarship'],
    tags: ['Development', 'Extraction', 'Agriculture'],
  },
  {
    key: 'humanCost',
    label: 'Human vulnerability',
    description: 'The scenario includes risk to communities, health, displacement, or human dependence on environmental conditions.',
    keywords: ['community', 'communities', 'residents', 'public health', 'drinking water', 'flood', 'storm', 'displacement', 'future generations', 'food security', 'indigenous', 'sacred'],
    tags: ['Climate', 'Indigenous concerns', 'Long-term sustainability'],
  },
  {
    key: 'animalHarm',
    label: 'Animal harm',
    description: 'The scenario involves suffering, injury, habitat pressure, or mortality affecting animals.',
    keywords: ['animal', 'animals', 'bird', 'birds', 'fish', 'pollinator', 'pollinators', 'wildlife', 'suffering', 'pain', 'harm', 'kill', 'mortality', 'endangered'],
    tags: ['Species harm', 'Animal suffering', 'Biodiversity'],
  },
  {
    key: 'livingSystems',
    label: 'Nonhuman life',
    description: 'Plants, species, habitats, or biological flourishing are central to the case.',
    keywords: ['species', 'plant', 'plants', 'forest', 'wetland', 'habitat', 'biodiversity', 'organism', 'soil', 'old-growth', 'reef', 'river'],
    tags: ['Habitat destruction', 'Conservation', 'Biodiversity', 'Agriculture'],
  },
  {
    key: 'ecosystemDisruption',
    label: 'Ecosystem disruption',
    description: 'The scenario affects ecological relationships, resilience, nutrient cycles, land health, or system-wide stability.',
    keywords: ['ecosystem', 'ecosystems', 'ecological', 'integrity', 'collapse', 'resilience', 'watershed', 'fragmentation', 'stability', 'balance', 'interdependence', 'wetlands', 'soil health'],
    tags: ['Ecosystem collapse', 'Habitat destruction', 'Climate', 'Long-term sustainability'],
  },
  {
    key: 'pollution',
    label: 'Pollution',
    description: 'Waste, contamination, emissions, toxins, or environmental degradation play a meaningful role.',
    keywords: ['pollution', 'emissions', 'contamination', 'pesticide', 'waste', 'runoff', 'toxic', 'toxins', 'air quality', 'water quality'],
    tags: ['Pollution', 'Climate', 'Agriculture'],
  },
  {
    key: 'longTermRisk',
    label: 'Long-term consequences',
    description: 'The text highlights future generations, irreversible damage, cumulative impacts, or sustainability concerns.',
    keywords: ['future', 'future generations', 'long-term', 'irreversible', 'permanent', 'sustainability', 'lasting', 'generational', 'legacy', 'depletion'],
    tags: ['Long-term sustainability', 'Climate', 'Development'],
  },
  {
    key: 'indigenousJustice',
    label: 'Indigenous and cultural concerns',
    description: 'The scenario includes Indigenous rights, sacred land, stewardship, or cultural continuity.',
    keywords: ['indigenous', 'tribe', 'tribal', 'sacred', 'ancestral', 'traditional', 'cultural', 'stewardship'],
    tags: ['Indigenous concerns', 'Conservation'],
  },
  {
    key: 'tradeoff',
    label: 'Development versus preservation',
    description: 'The case clearly sets a human development goal against ecological protection.',
    keywords: ['but', 'however', 'while', 'although', 'despite', 'tradeoff', 'versus'],
    tags: ['Development', 'Extraction', 'Conservation'],
  },
]

const frameworkProfiles = [
  {
    key: 'anthropocentrism',
    name: 'Anthropocentrism',
    standing: 'Human beings, especially present and future communities affected by environmental change.',
    principle: 'Nature matters primarily through its significance for human welfare, security, health, culture, and flourishing.',
    emphasis: {
      humanBenefit: 5,
      humanCost: 4,
      longTermRisk: 3,
      pollution: 3,
      indigenousJustice: 3,
      tradeoff: 2,
      animalHarm: 1,
      livingSystems: 1,
      ecosystemDisruption: 2,
    },
  },
  {
    key: 'biocentrism',
    name: 'Biocentrism',
    standing: 'Living beings broadly understood: animals, plants, species, and organisms with their own good.',
    principle: 'Living things possess intrinsic value and should not be reduced to tools for human convenience alone.',
    emphasis: {
      livingSystems: 5,
      animalHarm: 4,
      longTermRisk: 3,
      pollution: 3,
      ecosystemDisruption: 2,
      indigenousJustice: 1,
      humanBenefit: 1,
      humanCost: 2,
      tradeoff: 2,
    },
  },
  {
    key: 'ecocentrism',
    name: 'Ecocentrism',
    standing: 'Ecological communities, species relationships, land health, and the integrity of ecosystems as wholes.',
    principle: 'Moral evaluation should protect resilience, interdependence, biodiversity, and the integrity of the larger environmental system.',
    emphasis: {
      ecosystemDisruption: 5,
      livingSystems: 4,
      longTermRisk: 4,
      pollution: 3,
      indigenousJustice: 2,
      humanCost: 2,
      humanBenefit: 1,
      animalHarm: 2,
      tradeoff: 2,
    },
  },
]

const frameworkIntros = {
  Anthropocentrism:
    'This framework begins with the question of how environmental change shapes human lives, institutions, and shared futures.',
  Biocentrism:
    'This framework asks us to widen moral concern beyond humanity and take the interests of living beings seriously in their own right.',
  Ecocentrism:
    'This framework evaluates the scenario at the level of ecological systems rather than only individual benefits or harms.',
}

function normalizeText(value) {
  return value.toLowerCase()
}

function buildTagText(tags) {
  return tags.map((tag) => tag.toLowerCase()).join(' ')
}

function collectMatches(text, tagText, definition) {
  const keywordMatches = definition.keywords.filter((keyword) => text.includes(keyword))
  const tagMatches = definition.tags.filter((tag) => tagText.includes(tag.toLowerCase()))
  return [...new Set([...keywordMatches, ...tagMatches])]
}

function scoreSignals(text, selectedTags) {
  const tagText = buildTagText(selectedTags)

  return signalDefinitions.map((definition) => {
    const matches = collectMatches(text, tagText, definition)
    return {
      key: definition.key,
      label: definition.label,
      description: definition.description,
      matches,
      strength: matches.length,
    }
  })
}

function getSignalMap(signals) {
  return Object.fromEntries(signals.map((signal) => [signal.key, signal]))
}

function getTopMatches(signalMap, profile) {
  return Object.entries(profile.emphasis)
    .map(([key, weight]) => {
      const signal = signalMap[key]
      return {
        key,
        label: signal.label,
        description: signal.description,
        matches: signal.matches,
        weightedScore: signal.strength * weight,
        strength: signal.strength,
      }
    })
    .filter((entry) => entry.strength > 0)
    .sort((first, second) => second.weightedScore - first.weightedScore)
    .slice(0, 4)
}

function buildConclusion(profile, score, signalMap) {
  const developmentPressure = signalMap.humanBenefit.strength > 0
  const ecologicalPressure = signalMap.ecosystemDisruption.strength + signalMap.livingSystems.strength + signalMap.pollution.strength

  if (score === 0) {
    return `${profile.name} would treat this as an open case and would ask for more detail before reaching a confident verdict.`
  }

  if (profile.name === 'Anthropocentrism') {
    return developmentPressure && ecologicalPressure > 0
      ? 'Likely to weigh environmental protection against human welfare and support preservation when human communities depend on the damaged environment.'
      : 'Likely to judge the scenario by its consequences for human welfare, public interest, and future social stability.'
  }

  if (profile.name === 'Biocentrism') {
    return ecologicalPressure > 0
      ? 'Likely to criticize the action when it treats living beings as expendable for human advantage.'
      : 'Likely to ask whether living organisms are being respected rather than reduced to instruments.'
  }

  return ecologicalPressure > 0
    ? 'Likely to criticize the action if it fragments habitats, degrades ecological integrity, or destabilizes the wider environmental community.'
    : 'Likely to focus on whether the decision preserves ecological resilience and systemic balance.'
}

function buildWhyItFits(profile, topMatches, signalMap) {
  const matchedSignals = topMatches.map((entry) => entry.label.toLowerCase())

  if (matchedSignals.length === 0) {
    return `${frameworkIntros[profile.name]} More detail about affected communities, living beings, and ecosystem impacts would sharpen the analysis.`
  }

  const firstSentence = `${frameworkIntros[profile.name]} In this scenario, the strongest cues are ${matchedSignals.join(', ')}.`

  if (profile.name === 'Anthropocentrism') {
    const futureFocus = signalMap.longTermRisk.strength > 0 ? ' It also matters that the scenario raises long-term consequences for future people rather than only short-term gain.' : ''
    return `${firstSentence} That makes the theory ask whether environmental harm ultimately undermines human health, security, livelihood, cultural continuity, or the common good.${futureFocus}`
  }

  if (profile.name === 'Biocentrism') {
    return `${firstSentence} The theory treats life as morally considerable in itself, so it resists arguments that justify damage simply because humans profit from it. It pays close attention to whether organisms, habitats, and species are denied the conditions they need to flourish.`
  }

  return `${firstSentence} Ecocentrism is especially concerned with how separate harms connect into a larger pattern of ecological disruption. Instead of asking only who is immediately helped or hurt, it asks whether the action weakens biodiversity, resilience, and the integrity of the land as a whole.`
}

function buildScenarioSummary(signalMap) {
  const activeSignals = Object.values(signalMap).filter((signal) => signal.strength > 0)

  if (activeSignals.length === 0) {
    return 'The scenario is still quite open-ended, so the tool is drawing mostly from general environmental ethics principles rather than strong textual clues.'
  }

  const labels = activeSignals.slice(0, 5).map((signal) => signal.label.toLowerCase())
  return `Your scenario most clearly raises ${labels.join(', ')}, which is why the analysis emphasizes competing moral lenses rather than a single automatic verdict.`
}

function buildReasoningBreakdown(signalMap) {
  return Object.values(signalMap)
    .filter((signal) => signal.strength > 0)
    .sort((first, second) => second.strength - first.strength)
    .map((signal) => ({
      label: signal.label,
      description: signal.description,
      evidence: signal.matches,
    }))
}

function buildComparison(frameworks, signalMap) {
  const anthropocentric = frameworks.find((framework) => framework.name === 'Anthropocentrism')
  const biocentric = frameworks.find((framework) => framework.name === 'Biocentrism')
  const ecocentric = frameworks.find((framework) => framework.name === 'Ecocentrism')

  const lines = [
    {
      title: 'Anthropocentrism',
      text: signalMap.humanBenefit.strength + signalMap.humanCost.strength > 0
        ? 'This lens centers human welfare. It asks whether environmental harm can be justified by jobs, safety, development, or public benefit, and whether those gains are outweighed by risks to communities, health, or future generations.'
        : 'This lens would still ask how the case matters for human welfare, even if the scenario is described mainly in ecological terms.',
    },
    {
      title: 'Biocentrism',
      text: signalMap.livingSystems.strength + signalMap.animalHarm.strength > 0
        ? 'This lens centers the intrinsic worth of living beings. It highlights damage to species, habitats, plants, and animals as morally serious even when humans stand to benefit.'
        : 'This lens would ask whether overlooked forms of life are present and whether they are being treated merely as means.',
    },
    {
      title: 'Ecocentrism',
      text: signalMap.ecosystemDisruption.strength + signalMap.pollution.strength > 0
        ? 'This lens centers ecological wholes. It focuses on biodiversity, land health, interdependence, and the stability of the wider system rather than only on individual organisms or immediate human interests.'
        : 'This lens would ask whether the action preserves or weakens the integrity of the larger ecological community.',
    },
  ]

  const tension = signalMap.tradeoff.strength > 0 || signalMap.humanBenefit.strength > 0
    ? 'The main tension in this scenario is between development-oriented reasons and preservation-oriented reasons. Human-centered benefits may look compelling under anthropocentrism, while biocentrism and ecocentrism become more critical as harms to life and ecological systems become clearer.'
    : 'The frameworks converge more than they conflict here, but they still justify their conclusions differently: human welfare, respect for life, and ecological integrity are not the same kind of moral reason.'

  return {
    lines,
    tension,
    topFramework: frameworks[0].name,
    summary: `Overall, ${anthropocentric.score >= biocentric.score && anthropocentric.score >= ecocentric.score ? 'human-centered concerns are especially prominent' : ecocentric.score >= biocentric.score ? 'ecosystem-level concerns are especially prominent' : 'the intrinsic worth of living beings is especially prominent'} in the way the scenario is described.`,
  }
}

function buildVisualization(frameworks) {
  const highest = Math.max(...frameworks.map((framework) => framework.score), 1)

  return frameworks.map((framework) => ({
    name: framework.name,
    score: framework.score,
    percent: Math.max(14, Math.round((framework.score / highest) * 100)),
  }))
}

export function analyzeScenario(input, selectedTags = []) {
  const text = normalizeText(input)
  const signals = scoreSignals(text, selectedTags)
  const signalMap = getSignalMap(signals)

  const frameworks = frameworkProfiles
    .map((profile) => {
      const score = Object.entries(profile.emphasis).reduce((total, [key, weight]) => {
        return total + signalMap[key].strength * weight
      }, 0)

      const topMatches = getTopMatches(signalMap, profile)

      return {
        name: profile.name,
        standing: profile.standing,
        principle: profile.principle,
        score,
        judgment: buildConclusion(profile, score, signalMap),
        explanation: buildWhyItFits(profile, topMatches, signalMap),
        evidence: topMatches,
      }
    })
    .sort((first, second) => second.score - first.score)

  return {
    frameworks,
    selectedTags,
    scenarioSummary: buildScenarioSummary(signalMap),
    reasoningBreakdown: buildReasoningBreakdown(signalMap),
    comparison: buildComparison(frameworks, signalMap),
    visualization: buildVisualization(frameworks),
    glossary: glossaryEntries,
  }
}
