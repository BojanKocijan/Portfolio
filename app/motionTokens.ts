/** Scroll chapter motion follows the reading position, not an independent clock. */
export const chapterMotion = {
  progress: [0, 0.34, 0.60, 1],
  textY: [46, 0, 0, -34],
  textOpacity: [0.82, 1, 1, 0.82],
  numberY: [54, 0, -40],
  numberScale: [0.90, 1, 1.10],
  photoY: ['7%', '-7%'],
  photoScale: 1.17,
  productY: [24, 0, 0, -18],
  productOpacity: [0.76, 1, 1, 0.76],
  spring: { stiffness: 210, damping: 23, mass: 0.45, restDelta: 0.001 },
}
