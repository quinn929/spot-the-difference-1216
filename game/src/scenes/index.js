import { aquarium } from './aquarium.js';
import { bakery } from './bakery.js';
import { aviary } from './aviary.js';
import { pagoda } from './pagoda.js';
import { cellar } from './cellar.js';
import { trainCar } from './trainCar.js';
export const SCENES = [aquarium, bakery, aviary, pagoda, cellar, trainCar];
export const TOTAL_DIFFERENCES = SCENES.reduce((sum, scene) => sum + scene.differences.length, 0);
