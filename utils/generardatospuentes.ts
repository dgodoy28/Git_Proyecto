import { faker } from '@faker-js/faker';

export const randomIntString = (min = 0, max = 1000): string =>
  faker.number.int({ min, max }).toString();

export const letrasaleatorias = (): string => faker.string.alpha({ length: 9 });

export const randomMoneyString = (min = 1, max = 10000000): string =>
  faker.number.float({ min, max, multipleOf: 0.01 }).toFixed(2);

export const randomlongitud = (): string =>
  faker.number.float({ min: -180, max: 180,  fractionDigits: 6 }).toFixed(6);

export const randomlatitud = (): string =>
  faker.number.float({ min: -90, max: 90,  fractionDigits: 6 }).toFixed(6);

export const randomNumber = (): string =>
  faker.number.float({ min: 1, max: 8,  fractionDigits: 2 }).toFixed(2);

export const randomNum = (min = 1, max = 99): string =>
  faker.number.int({ min, max }).toString();

export const randomNumb = (min = 1, max = 4): string =>
  faker.number.int({ min, max }).toString();

export const randomNumLarg = (): string => //Valor para numero de Largo
  faker.number.float({ min: 1, max: 999,  fractionDigits: 4 }).toFixed(4);

export const generarDatospuentes = () => ({
  fnombrepuente: letrasaleatorias(),
  fnombretramo: letrasaleatorias(),
  fidpuente: randomIntString(),
  flatitud: randomlatitud(),
  flongitud: randomlongitud(),
  farea: randomNumber(),
  fnrocarriles: randomNumb(),
  fnroapoyos: randomNum(),
  flargo:randomNumLarg(),
  fareatotal: randomMoneyString(),
});