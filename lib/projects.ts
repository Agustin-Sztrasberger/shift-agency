// Datos de los casos de estudio. Se usan en el modal de Trabajos y en /proyectos/[slug].

// Imágenes extra del caso (se muestran una debajo de la otra, a todo el ancho).
// width/height son las medidas reales del archivo: evitan saltos mientras carga.
export type GalleryImage = { src: string; alt: string; width: number; height: number };

export const projectDetails = {
  batter: {
    label: "Caso de estudio 01",
    title: "Branding y sitio web",
    client: "Batter",
    category: "Software gastronómico",
    thumbnail: "/images/proyectos/batter-sitio.webp",
    cover: "/images/proyectos/batter-sitio.webp",
    intro:
      "Una marca y un sitio para un software que pone pedidos, reservas y clientes de bares, cafés y restaurantes en un solo lugar.",
    objective:
      "Darle a Batter una identidad propia y un sitio que explique el producto con claridad y lleve a pedir una demo.",
    services: ["Branding", "Identidad visual", "Diseño Web", "UX/UI"],
    gallery: [
      { src: "/images/proyectos/batter-marca.webp", alt: "Sistema de marca de Batter: logo, isotipo, paleta de colores y tipografía", width: 1600, height: 5193 },
    ] as GalleryImage[],
    metrics: [
      ["01", "Objetivo", "Una marca reconocible para un producto tecnológico pensado para la gastronomía."],
      ["02", "Planificación", "Un sitio que recorre funciones, planes y preguntas hasta la consulta."],
      ["03", "Resultado", "Una identidad consistente entre la marca, el sitio y el propio software."],
    ],
  },
  "del-toro": {
    label: "Caso de estudio 02",
    title: "Sitio web, brochure y redes",
    client: "Del Toro Propiedades",
    category: "Inmobiliaria",
    thumbnail: "/images/proyectos/del-toro-brochure.webp",
    cover: "/images/proyectos/del-toro-brochure.webp",
    intro:
      "Un sitio nuevo, piezas impresas y redes con una misma voz, para que cada propiedad y cada desarrollo se presenten como merecen.",
    objective:
      "Renovar la presencia de Del Toro Propiedades: una web propia para mostrar y consultar propiedades, un brochure para sus desarrollos y contenido para redes que sostenga la marca todos los meses.",
    services: ["Diseño Web", "Brochure", "Diseño Gráfico", "Redes Sociales"],
    gallery: [] as GalleryImage[],
    metrics: [
      ["01", "Objetivo", "Que la marca se vea igual de sólida en la web, en papel y en redes."],
      ["02", "Planificación", "Un sitio pensado para llegar a la consulta y piezas que presentan cada desarrollo, como Bull Canning."],
      ["03", "Resultado", "Una inmobiliaria con una imagen coherente en cada punto de contacto."],
    ],
  },
  "diseno-web": {
    label: "Caso de estudio 03",
    title: "Diseño Web",
    client: "Embassy Zona Franca",
    category: "Logística",
    thumbnail: "/images/thumbnail.png",
    cover: "/images/thumbnail.png",
    intro:
      "Una experiencia digital clara, expresiva y pensada para que cada visita se convierta en una oportunidad.",
    objective:
      "Ordenar la presencia digital de la marca y convertir su identidad en una experiencia web memorable.",
    services: ["Dirección creativa", "Diseño Web", "Contenido digital"],
    gallery: [] as GalleryImage[],
    metrics: [
      ["01", "Objetivo", "Una plataforma más clara, atractiva y fácil de recorrer."],
      ["02", "Planificación", "Una estructura que acompaña el recorrido natural de cada usuario."],
      ["03", "Resultado", "Una identidad consistente en cada pantalla y punto de contacto."],
    ],
  },
  rebranding: {
    label: "Caso de estudio 04",
    title: "Rebranding",
    client: "Bashem Realty",
    category: "Inmobiliaria",
    thumbnail: "/images/thumbnail.png",
    cover: "/images/thumbnail.png",
    intro:
      "Una nueva forma de presentarse, con una identidad que comunica confianza desde el primer vistazo.",
    objective:
      "Construir un sistema visual capaz de acompañar el crecimiento de la marca sin perder cercanía.",
    services: ["Estrategia", "Identidad visual", "Dirección creativa"],
    gallery: [] as GalleryImage[],
    metrics: [
      ["01", "Objetivo", "Hacer visible el diferencial de la marca."],
      ["02", "Planificación", "Traducir la estrategia en un lenguaje visual propio."],
      ["03", "Resultado", "Una marca más reconocible, coherente y preparada para crecer."],
    ],
  },
  "creacion-de-contenido": {
    label: "Caso de estudio 05",
    title: "Marca, diseño, redes y filmación",
    client: "ABRE Desarrollos",
    category: "Desarrolladora",
    thumbnail: "/images/proyectos/abre-portada.webp",
    cover: "/images/proyectos/abre-portada.webp",
    intro:
      "Acompañamos a ABRE Desarrollos en el día a día de su marca: desde las piezas de cada desarrollo hasta las redes y la filmación.",
    objective:
      "Que cada desarrollo de ABRE, de la obra a la pantalla, se comunique con la misma identidad.",
    services: ["Mantenimiento de marca", "Diseño", "Redes Sociales", "Filmación"],
    gallery: [
      { src: "/images/proyectos/abre-aerea.webp", alt: "Vista aérea de la calle con el cartel de obra de ABRE Coronel Díaz", width: 2000, height: 1125 },
    ] as GalleryImage[],
    metrics: [
      ["01", "Objetivo", "Sostener una marca reconocible en cada desarrollo y en cada canal."],
      ["02", "Planificación", "Diseño de piezas, como el cartel de obra de ABRE Coronel Díaz, redes mensuales y filmaciones."],
      ["03", "Resultado", "Una desarrolladora que se ve igual de sólida en la calle y en las redes."],
    ],
  },
} as const;

export type ProjectSlug = keyof typeof projectDetails;
export type Project = (typeof projectDetails)[ProjectSlug];

export function getProjectSlug(title: string) {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
