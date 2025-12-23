
import { ServiceItem, PackageItem, WorkingHours } from './types';

export const PASSADORIA_SERVICES: ServiceItem[] = [
  { name: 'Camisa Social', price: 10.00 },
  { name: 'Camisa Polo', price: 10.00 },
  { name: 'Camiseta', price: 9.00 },
  { name: 'Blusa de Seda', price: 22.00 },
  { name: 'Blazer Masculino', price: 30.00 },
  { name: 'Blazer Feminino', price: 32.00 },
  { name: 'Calça Social', price: 13.00 },
  { name: 'Calça Pantalona', price: 18.00 },
  { name: 'Calça Jeans/Sarja', price: 12.00 },
  { name: 'Colete', price: 25.00 },
  { name: 'Farda', price: 45.00, note: 'Com goma' },
  { name: 'Fronha', price: 4.00, note: 'A partir de' },
  { name: 'Jaqueta Couro Masc.', price: 90.00, note: 'A partir de' },
  { name: 'Jaqueta Couro Fem.', price: 60.00, note: 'A partir de' },
  { name: 'Jaqueta Jeans', price: 25.00 },
  { name: 'Lençol Solteiro', price: 10.00 },
  { name: 'Lençol Casal', price: 15.00 },
  { name: 'Lençol Queen', price: 18.00 },
  { name: 'Lençol King', price: 20.00 },
  { name: 'Macacão Longo', price: 30.00 },
  { name: 'Short Feminino', price: 15.00, note: 'A partir de' },
  { name: 'Sobretudo', price: 40.00, note: 'A partir de' },
  { name: 'Terno', price: 45.00 },
  { name: 'Vestido', price: 30.00, note: 'A partir de' },
  { name: 'Vestido de Festa', price: 60.00, note: 'A partir de' }
];

export const LAVANDERIA_SERVICES: ServiceItem[] = [
  { name: 'Camisa Social', price: 10.00 },
  { name: 'Camisa Polo', price: 12.00 },
  { name: 'Camiseta', price: 15.00 },
  { name: 'Blusa de Seda', price: 30.00 },
  { name: 'Blazer Masculino', price: 30.00 },
  { name: 'Blazer Feminino', price: 35.00 },
  { name: 'Calça Social', price: 10.00 },
  { name: 'Calça Pantalona', price: 25.00 },
  { name: 'Colete', price: 30.00 },
  { name: 'Cortina', price: 60.00, note: 'A partir de' },
  { name: 'Edredom Solteiro', price: 15.00 },
  { name: 'Edredom Casal', price: 35.00 },
  { name: 'Edredom Queen', price: 40.00 },
  { name: 'Edredom King', price: 45.00 },
  { name: 'Edredom Super King', price: 50.00 },
  { name: 'Farda', price: 55.00, note: 'Com goma' },
  { name: 'Fronha', price: 6.00, note: 'A partir de' },
  { name: 'Jaqueta Couro Masc.', price: 90.00, note: 'A partir de' },
  { name: 'Jaqueta Couro Fem.', price: 60.00, note: 'A partir de' },
  { name: 'Jaqueta Jeans', price: 35.00 },
  { name: 'Lençol Solteiro', price: 15.00 },
  { name: 'Lençol Casal', price: 22.00 },
  { name: 'Lençol Queen', price: 25.00 },
  { name: 'Lençol King', price: 28.00 },
  { name: 'Macacão Longo', price: 45.00 },
  { name: 'Short Feminino', price: 30.00, note: 'A partir de' },
  { name: 'Sobretudo', price: 80.00, note: 'A partir de' },
  { name: 'Tapete', price: 45.00, note: 'Preço por m²' },
  { name: 'Tênis', price: 28.00, note: 'A partir de' },
  { name: 'Terno', price: 50.00, note: 'Lavagem a seco' },
  { name: 'Vestido', price: 40.00, note: 'A partir de' },
  { name: 'Vestido de Festa', price: 80.00, note: 'A partir de' }
];

export const PACKAGES: PackageItem[] = [
  {
    name: 'Pacote Essencial Ironing',
    price: 150.00,
    description: 'Passadoria de 20 peças simples e camisas sociais. Perfeito para manter seu guarda-roupa da semana impecável.',
    validity: 'Válido por 30 dias'
  }
];

export const OPENING_HOURS: WorkingHours[] = [
  { day: 'Segunda-feira', hours: '08:00 - 17:30' },
  { day: 'Terça-feira', hours: '08:00 - 17:30' },
  { day: 'Quarta-feira', hours: '08:00 - 17:30' },
  { day: 'Quinta-feira', hours: '08:00 - 17:30' },
  { day: 'Sexta-feira', hours: '08:00 - 17:30' },
  { day: 'Sábado', hours: '08:00 - 12:00' },
  { day: 'Domingo', hours: 'Fechado' }
];

export const CONTACT_INFO = {
  phone: '(61) 3245-8521',
  whatsapp: '(61) 99933-2525',
  email: 'apassadeiraservice@gmail.com',
  address: 'Scls 315 Bloco C Loja 33 Asa Sul, Brasília - DF, 70384-510'
};
