

// the city can be represented in three ways
// first, as a set of positioned squares from which we can derive:
// the position of its corners [(0,0), (3,0), (3, 2), (1, 2), (0, 1)]
// or the path made to draw the city: [3R, 2U, 2L, 1D, 1L, 1D]

export type Corner = [x: number, y: number]
export type Dir = "N" | "W" | "E" | "S"