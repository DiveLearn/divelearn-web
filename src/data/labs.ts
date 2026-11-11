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

// Cada módulo es un puerto del océano del curso (arte en public/img/navegando/lugar-mXX.webp).
export const lugaresLabs: Record<number, string> = {
  0: "El taller de la orilla",
  1: "La isla de la nube",
  2: "El faro de la arquitectura",
  3: "El puerto de los cables",
  4: "La bodega de la ballena",
  5: "La sala de máquinas del kraken",
  6: "La biblioteca de coral",
  7: "La fortaleza de la foca",
  8: "La torre de vigía",
  9: "El banco del fondo del mar",
  10: "La mesa de ayuda del pulpo",
  11: "El cofre del examen",
};

// Color del agua según la profundidad del puerto: lavanda arriba, azul noche abajo.
export const aguaLabs = (m: number) => {
  const a = [178, 202, 253], b = [31, 29, 92];
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * (m / 11)));
  return `rgb(${c.join(",")})`;
};

export const nivelesLabs = {
  basico: "Básico",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
} as const;

export const ordenNivel = { basico: 0, intermedio: 1, avanzado: 2 } as const;

// Correo para reportar errores en un lab (peer review mientras están en beta).
export const correoLabs = "mar@divelearn.cloud";
