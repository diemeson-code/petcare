
export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number;
}

export const services: Service[] = [
  {
    id: "banho",
    name: "Banho",
    description: "Higiene e limpeza para seu pet.",
    duration: 60,
  },
  {
    id: "tosa",
    name: "Tosa",
    description: "Cuidados com a pelagem.",
    duration: 60,
  },
  {
    id: "banho-tosa",
    name: "Banho e tosa",
    description: "Um cuidado completo para seu pet.",
    duration: 90,
  },
  {
    id: "consulta",
    name: "Consulta veterinária",
    description: "Atendimento veterinário.",
    duration: 30,
  },
];
