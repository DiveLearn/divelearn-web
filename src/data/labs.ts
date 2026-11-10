// Módulos del curso Navegando en AWS (CLF-C02). Los labs viven en src/content/labs/mXX-nivel.md.
export const modulosLabs: Record<number, string> = {
  0: "Antes de la nube: tu computador e internet",
  1: "La nube y tu cuenta de AWS",
  2: "Arquitectura bien hecha",
  3: "Redes: VPC, DNS y CDN",
  4: "Almacenamiento",
  5: "Cómputo",
  6: "Bases de datos",
  7: "Seguridad",
  8: "Monitoreo e IA",
  9: "Precios y costos",
  10: "Soporte y ayuda",
  11: "Rumbo al examen",
};

export const nivelesLabs = {
  basico: "Básico",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
} as const;

export const ordenNivel = { basico: 0, intermedio: 1, avanzado: 2 } as const;

// Correo para reportar errores en un lab (peer review mientras están en beta).
export const correoLabs = "mar@divelearn.cloud";
