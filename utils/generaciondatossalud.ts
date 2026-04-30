import { faker } from '@faker-js/faker';

export const randomIntString = (min = 1, max = 1000): string =>
  faker.number.int({ min, max }).toString();

export const letrasaleatorias = (): string => faker.string.alpha({ length: 9 });

export const randomMoneyString = (min = 1, max = 10000000): string =>
  faker.number.float({ min, max, multipleOf: 0.01 }).toFixed(2);

export const randomlongitud = (): string =>
  faker.number.float({ min: -180, max: 180,  fractionDigits: 6 }).toFixed(6);

export const randomlatitud = (): string =>
  faker.number.float({ min: -90, max: 90,  fractionDigits: 6 }).toFixed(6);

export const generarDatossalud = () => ({
  fidcentro: randomIntString(),
  fnombrecentro: letrasaleatorias(),
  flatitud: randomlatitud(),
  flongitud: randomlongitud(),
  fnumerodepisos: randomIntString(),
  fcasasdaniadas: randomIntString(),
  fvalorpormetro: randomMoneyString(),
  fareatotal: randomIntString(),
});