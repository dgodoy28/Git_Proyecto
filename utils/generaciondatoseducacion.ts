import { faker } from '@faker-js/faker';

export const randomnroaulas = (min = 0, max = 999): string =>
  faker.number.int({ min, max }).toString();

export const randomnropisos = (min = 0, max = 99): string =>
  faker.number.int({ min, max }).toString();

export const randomnombrecentro = (): string => //Valor para nombre carretera
 faker.location.streetAddress();

export const randomMoneyString = (min = 1, max = 999999999999): string =>
  faker.number.float({ min, max, multipleOf: 0.01 }).toFixed(2);

export const randomlongitud = (): string =>
  faker.number.float({ min: -180, max: 180,  fractionDigits: 6 }).toFixed(6);

export const randomlatitud = (): string =>
  faker.number.float({ min: -90, max: 90,  fractionDigits: 6 }).toFixed(6);

export const randomNumber = (): string =>
  faker.number.float({ min: 1, max: 8,  fractionDigits: 2 }).toFixed(2);

export const randomNum = (min = 1, max = 999999999999): string =>
  faker.number.int({ min, max }).toString();

export const randomcodigo = (min = 1, max = 10): string =>
  faker.number.int({ min, max }).toString();

export const randomNumLarg = (): string => //Valor para numero de Largo
  faker.number.float({ min: 1, max: 999,  fractionDigits: 4 }).toFixed(4);

export const generarDatoseducacion = () => ({
  fnombrecentro: randomnombrecentro(),
  fcodigocentro: randomcodigo(),
  fidplantel: randomcodigo(),
  flatitud: randomlatitud(),
  flongitud: randomlongitud(),
  fnrocentros: randomnroaulas(),
  fnroaulas: randomnroaulas(),
  fnropisos: randomnropisos(),
  fsuperficie: randomNum(),
  fvalorpormetro:randomMoneyString(),
});