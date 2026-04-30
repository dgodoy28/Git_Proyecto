import { faker } from '@faker-js/faker';


export const campomoneda = (min = 1, max = 9999999999): string => //valor campos moneda
  faker.number.float({ min, max, multipleOf: 0.01 }).toFixed(2);

export const num = (min = 1, max = 999999): string =>
  faker.number.int({ min, max }).toString();

export const numc = (min = 1, max = 99999): string =>
  faker.number.int({ min, max }).toString();

export const numcriterio = (min = 0, max = 3): number =>
  faker.number.int({ min, max });

export const nombre = (): string => faker.person.firstName();

export const apellido = (): string => faker.person.lastName();

export const texto = (): string =>faker.lorem.sentence()

export const id = (): string => faker.string.numeric(13);

export const generarDatosDemandas = () => ({
  fnroexpediente: num(),
  fvalorcuantia: campomoneda(),
  fmeses: num(),
  fnrocolegiacion: numc(),
  fobservacion: texto(),
  frecomendacion: texto(),
  fnombre: nombre(),
  fapellido: apellido(),
  fidentificacion: num(),
  fidentificaciondni: id(),
  fcriterio: numcriterio(),
});