import { faker } from '@faker-js/faker';


export const randomMoneyString = (min = 0, max = 10000000): string => //valor por metros lineales
  faker.number.float({ min, max, multipleOf: 0.01 }).toFixed(2);


export const randomNum = (min = 1, max = 99999999): string => // valor para ID del tramo
  faker.number.int({ min, max }).toString();

export const randomNumb = (min = 1, max = 4): string => //Valor para numero de carriles
  faker.number.int({ min, max }).toString();

export const randomNumLarg = (): string => //Valor para numero de Largo
  faker.number.float({ min: 1, max: 9999,  fractionDigits: 4 }).toFixed(4);

export const randomNumAnch = (): string => //Valor para numero de Ancho
  faker.number.float({ min: 1, max: 99,  fractionDigits: 4 }).toFixed(4);

export const randomnombretramo = (): string => //Valor para nombre tramo
 faker.location.street();

export const randomnombrecarretera = (): string => //Valor para nombre carretera
 faker.location.streetAddress();


export const generarDatosCarreteras = () => ({
  fnombrecarretera: randomnombrecarretera(),
  fidtramo: randomNum(),
  fnombretramo: randomnombretramo(),
  fnrocarriles: randomNumb(),
  flargo: randomNumLarg(),
  fancho: randomNumAnch(),
  fvalormetros: randomMoneyString(),
});