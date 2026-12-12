// art/s3d/spanx/cast.ts — the people in the Spanx S3D Short (own CC designs)
import type { Look } from '../cutout'

export const SARA: Look = { fem: true, hair: 'bob', hairColor: '#e2b45a', outfit: 'shirt', top: '#e2574c', pants: '#3b4a6b', shoes: '#7a2a24', seed: 11 }
export const SARA_WHITE: Look = { ...SARA, pants: '#f6f3ec', shoes: '#d8a46a' } // party outfit: white pants
export const SARA_SALES: Look = { ...SARA, outfit: 'suit', top: '#f6f2ea', top2: '#2f4f7a', pants: '#2f4f7a', shoes: '#26324a' } // fax sales suit
export const SARA_BOSS: Look = { ...SARA, outfit: 'suit', top: '#fbf7ef', top2: '#e2574c', pants: '#f6f3ec', shoes: '#c0392b' } // 2021 founder
export const MILL_OWNER: Look = { hair: 'bald', hairColor: '#7a6a5c', mustache: true, glasses: true, outfit: 'shirt', top: '#dfe8f2', tie: '#7a2a24', pants: '#5c5348', build: 1.2, old: true, seed: 21 }
export const MILL_MAN: Look = { hair: 'slick', hairColor: '#5b4636', outfit: 'overall', top: '#6b8fae', pants: '#4f5f74', seed: 22 }
export const DAUGHTER_A: Look = { fem: true, kid: false, hair: 'bun', hairColor: '#6a3e24', outfit: 'tee', top: '#f3d36b', pants: '#4a6fa5', seed: 31 }
export const DAUGHTER_B: Look = { fem: true, hair: 'bob', hairColor: '#2e2018', outfit: 'tee', top: '#9fd3c7', pants: '#6a4a8a', seed: 32 }
export const DAUGHTER_C: Look = { fem: true, kid: true, hair: 'bob', hairColor: '#b86b3a', outfit: 'tee', top: '#f6f2ea', stripes: '#e2574c', pants: '#3b4a6b', seed: 33 }
export const BUYER: Look = { fem: true, hair: 'bun', hairColor: '#2b1d15', glasses: true, outfit: 'suit', top: '#f7f3ec', top2: '#5a4a6e', pants: '#3d3348', seed: 41 }
export const DOOR_MAN: Look = { hair: 'side', hairColor: '#3a2a20', outfit: 'shirt', top: '#f1ede4', tie: '#2a4a3a', pants: '#6b6f78', seed: 51 }
export const DOOR_WOMAN: Look = { fem: true, hair: 'bob', hairColor: '#8a5a3a', outfit: 'sweater', top: '#a8c69f', pants: '#5c6a7a', seed: 52 }
export const WORKER_A: Look = { fem: true, hair: 'bun', hairColor: '#5a3a28', outfit: 'shirt', top: '#cfe3f0', pants: '#33415c', seed: 61 }
export const WORKER_B: Look = { hair: 'side', hairColor: '#2a1d16', outfit: 'tee', top: '#e8a87c', pants: '#41505f', seed: 62 }
export const WORKER_C: Look = { fem: true, hair: 'curly', hairColor: '#2a1d16', skin: '#a8714c', outfit: 'shirt', top: '#f2d16b', pants: '#2c3e50', seed: 63 }
export const WORKER_D: Look = { hair: 'curly', hairColor: '#1f1510', skin: '#8a5a3c', outfit: 'sweater', top: '#5f7f9f', pants: '#3a3a44', seed: 64 }
export const HOST: Look = { fem: true, hair: 'curly', hairColor: '#2a1a12', skin: '#9a6446', outfit: 'suit', top: '#f7efe2', top2: '#b0306a', pants: '#b0306a', seed: 71 }
