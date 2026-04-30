import { faker } from '@faker-js/faker';

export const randomIntString = (min = 1, max = 1000): string =>
  faker.number.int({ min, max }).toString();


export const randomMoneyString = (min = 1, max = 10000000): string =>
  faker.number.float({ min, max, multipleOf: 0.01 }).toFixed(2);


export const generarDatosDanio = () => ({
  ftarjetadedatos: randomIntString(),
  ffallecidos: randomIntString(),
  fheridos: randomIntString(),
  fperdidos: randomIntString(),
  fcasasdestruidas: randomIntString(),
  fcasasdaniadas: randomIntString(),
  fafectadosindirectos: randomIntString(),
  fafectadosdirectos: randomIntString(),
  freubicados: randomIntString(),
  fevacuados: randomIntString(),
  fperdidaseco: randomMoneyString(),
  fcentroeducativo: randomIntString(),
  fhospitales: randomIntString(),
  fdanioscultivos: randomIntString(),
  fganadoperdido: randomIntString(),
  fdanioscarreteras: randomIntString(),
});