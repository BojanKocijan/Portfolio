/** Discrete chapter cuts mirror Political Multiverse's independent image and copy planes. */
export const chapterMotion = {
  duration: 1.35,
  ease: [0.22, 1, 0.36, 1] as const,
  copyDelay: 0.56,
  copyY: 90,
  numberY: 56,
  numberExit: 2.2,
  photoApproach: 1.16,
  photoExit: 2.1,
  portalIn: 0.2,
  groundReveal: 0.61,
  revealAt: 0.81,
  portalScale: 14,
  wordsPerUnit: 42,
  fitTolerance: 6,
  alignTolerance: 24,
  entryTolerance: 64,
  entryFraction: 0.12,
  gestureRest: 220,
  wheelThreshold: 24,
  touchIntent: 4,
  touchThreshold: 48,
  reducedLock: 250,
}

/** Political Multiverse chapter announcement cadence. */
export const projectCut = { duration: 2.3, zoomAt: .60, cardEase: [.16,1,.3,1] as const, zoomEase: [.7,0,.84,0] as const }
