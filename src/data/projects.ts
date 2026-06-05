export type ProjectImage = {
  src: string;
  alt: string;
  position?: string;
};

export type Project = {
  slug: string;
  id: string;
  title: string;
  category: string;
  location: string;
  area?: string;
  year?: string;
  status: string;
  scope: string;
  description: string;
  coverImage: ProjectImage;
  galleryImages: ProjectImage[];
  quickFacts: string[];
};

const projectImage = (
  src: string,
  alt: string,
  position?: string
): ProjectImage => ({
  src,
  alt,
  position
});

export const projects: Project[] = [
  {
    slug: "casa-gba",
    id: "casa-gba",
    title: "Casa GBA",
    category: "Vivienda premium",
    location: "San Pablo Country",
    area: "502 m²",
    year: "Residencial",
    status: "Obra premium",
    scope: "Proyecto + dirección + ejecución",
    description:
      "Una vivienda de escala generosa, lenguaje sobrio y materialidad contundente, pensada para integrar vida familiar, luz natural y permanencia.",
    coverImage: projectImage(
      "/images/ba/proyectos/casa-gba/casa-gba-03.jpg",
      "Casa GBA iluminada al atardecer en San Pablo Country",
      "center"
    ),
    galleryImages: [
      projectImage(
        "/images/ba/proyectos/casa-gba/casa-gba-03.jpg",
        "Vista exterior nocturna de Casa GBA"
      ),
      projectImage(
        "/images/ba/proyectos/casa-gba/casa-gba-02.jpg",
        "Galería y piscina de Casa GBA"
      ),
      projectImage(
        "/images/ba/proyectos/casa-gba/casa-gba-05.jpg",
        "Comedor de Casa GBA con ventanales amplios"
      ),
      projectImage(
        "/images/ba/proyectos/casa-gba/casa-gba-06.jpg",
        "Interior de Casa GBA con cocina y visual al jardín"
      ),
      projectImage(
        "/images/ba/proyectos/casa-gba/casa-gba-04.jpg",
        "Vista desde Casa GBA hacia el paisaje"
      )
    ],
    quickFacts: ["Hormigón visto", "Galerías profundas", "Planta funcional"]
  },
  {
    slug: "casa-nb",
    id: "casa-nb",
    title: "Casa NB",
    category: "Vivienda premium",
    location: "San Pablo Country",
    year: "Residencial",
    status: "Vivienda en venta",
    scope: "Diseño + proyecto + obra",
    description:
      "Casa de líneas modernas y presencia serena, con espacios abiertos, expansión exterior y una lectura precisa del entorno residencial.",
    coverImage: projectImage(
      "/images/ba/proyectos/casa-nb/casa-nb-02.jpg",
      "Fachada de Casa NB en San Pablo Country",
      "center"
    ),
    galleryImages: [
      projectImage(
        "/images/ba/proyectos/casa-nb/casa-nb-02.jpg",
        "Fachada principal de Casa NB"
      ),
      projectImage(
        "/images/ba/proyectos/casa-nb/casa-nb-01.jpg",
        "Acceso arbolado de Casa NB"
      ),
      projectImage(
        "/images/ba/proyectos/casa-nb/casa-nb-04.jpg",
        "Vista posterior de Casa NB"
      ),
      projectImage(
        "/images/ba/proyectos/casa-nb/casa-nb-05.jpg",
        "Piscina y galería de Casa NB"
      ),
      projectImage(
        "/images/ba/proyectos/casa-nb/casa-nb-06.jpg",
        "Detalle material de Casa NB"
      )
    ],
    quickFacts: ["Doble planta", "Entorno verde", "Expansión exterior"]
  },
  {
    slug: "casa-vj",
    id: "casa-vj",
    title: "Casa VJ",
    category: "Vivienda residencial",
    location: "San Pablo Country",
    year: "Residencial",
    status: "Vivienda realizada",
    scope: "Proyecto + dirección + terminaciones",
    description:
      "Una vivienda cálida y contemporánea, donde madera, luz natural y proporciones limpias construyen una experiencia doméstica precisa.",
    coverImage: projectImage(
      "/images/ba/proyectos/casa-vj/casa-vj-01.jpg",
      "Fachada de Casa VJ con volumen de madera",
      "center"
    ),
    galleryImages: [
      projectImage(
        "/images/ba/proyectos/casa-vj/casa-vj-01.jpg",
        "Fachada principal de Casa VJ"
      ),
      projectImage(
        "/images/ba/proyectos/casa-vj/casa-vj-02.jpg",
        "Estar luminoso de Casa VJ"
      ),
      projectImage(
        "/images/ba/proyectos/casa-vj/casa-vj-03.jpg",
        "Comedor y cocina de Casa VJ"
      ),
      projectImage(
        "/images/ba/proyectos/casa-vj/casa-vj-05.jpg",
        "Interior con patio verde en Casa VJ"
      ),
      projectImage(
        "/images/ba/proyectos/casa-vj/casa-vj-06.jpg",
        "Sector social integrado de Casa VJ"
      )
    ],
    quickFacts: ["Madera natural", "Luz controlada", "Interior integrado"]
  },
  {
    slug: "casa-olivos",
    id: "casa-olivos",
    title: "Casa Olivos",
    category: "Entrega 2024",
    location: "Tucumán",
    year: "2024",
    status: "Vivienda entregada",
    scope: "Diseño + obra + entrega",
    description:
      "Una entrega robusta y elegante, con hormigón, iluminación cálida y una resolución material pensada para durar.",
    coverImage: projectImage(
      "/images/ba/proyectos/casa-olivos/casa-olivos-02.jpg",
      "Fachada de Casa Olivos iluminada al atardecer",
      "center"
    ),
    galleryImages: [
      projectImage(
        "/images/ba/proyectos/casa-olivos/casa-olivos-02.jpg",
        "Fachada principal de Casa Olivos"
      ),
      projectImage(
        "/images/ba/proyectos/casa-olivos/casa-olivos-03.jpg",
        "Volúmenes de Casa Olivos con iluminación cálida"
      ),
      projectImage(
        "/images/ba/proyectos/casa-olivos/casa-olivos-04.jpg",
        "Interior nocturno de Casa Olivos"
      ),
      projectImage(
        "/images/ba/proyectos/casa-olivos/casa-olivos-05.jpg",
        "Circulación interior de Casa Olivos"
      ),
      projectImage(
        "/images/ba/proyectos/casa-olivos/casa-olivos-06.jpg",
        "Escalera y materialidad de Casa Olivos"
      )
    ],
    quickFacts: ["Hormigón", "Iluminación cálida", "Entrega 2024"]
  },
  {
    slug: "casa-pfa",
    id: "casa-pfa",
    title: "Casa PFA",
    category: "Vivienda realizada",
    location: "Tucumán",
    year: "Residencial",
    status: "Vivienda realizada",
    scope: "Proyecto + construcción",
    description:
      "Una vivienda funcional y contemporánea que combina planos livianos, madera, piedra y expansión exterior con una estética precisa.",
    coverImage: projectImage(
      "/images/ba/proyectos/casa-pfa/casa-pfa-03.jpg",
      "Fachada de Casa PFA en San Pablo Country",
      "center"
    ),
    galleryImages: [
      projectImage(
        "/images/ba/proyectos/casa-pfa/casa-pfa-03.jpg",
        "Fachada principal de Casa PFA"
      ),
      projectImage(
        "/images/ba/proyectos/casa-pfa/casa-pfa-02.jpg",
        "Galería exterior de Casa PFA"
      ),
      projectImage(
        "/images/ba/proyectos/casa-pfa/casa-pfa-04.jpg",
        "Exterior y piscina de Casa PFA"
      ),
      projectImage(
        "/images/ba/proyectos/casa-pfa/casa-pfa-05.jpg",
        "Acceso de Casa PFA"
      ),
      projectImage(
        "/images/ba/proyectos/casa-pfa/casa-pfa-06.jpg",
        "Vista exterior de Casa PFA"
      )
    ],
    quickFacts: ["Madera", "Galería", "Obra terminada"]
  },
  {
    slug: "casa-box",
    id: "casa-box",
    title: "Casa BOX",
    category: "Vivienda premium",
    location: "San Pablo Country",
    area: "430 m² cubiertos",
    year: "Residencial",
    status: "Vivienda premium",
    scope: "Diseño + proyecto + obra",
    description:
      "Una casa de dos plantas con lenguaje contundente, grandes aperturas y una relación franca entre volumen, jardín y uso cotidiano.",
    coverImage: projectImage(
      "/images/ba/proyectos/casa-box/casa-box-04.jpg",
      "Casa BOX con piscina y fachada posterior",
      "center"
    ),
    galleryImages: [
      projectImage(
        "/images/ba/proyectos/casa-box/casa-box-04.jpg",
        "Fachada posterior y piscina de Casa BOX"
      ),
      projectImage(
        "/images/ba/proyectos/casa-box/casa-box-01.jpg",
        "Acceso exterior de Casa BOX"
      ),
      projectImage(
        "/images/ba/proyectos/casa-box/casa-box-02.jpg",
        "Fachada de Casa BOX entre árboles"
      ),
      projectImage(
        "/images/ba/proyectos/casa-box/casa-box-03.jpg",
        "Vista frontal nocturna de Casa BOX"
      ),
      projectImage(
        "/images/ba/proyectos/casa-box/casa-box-05.jpg",
        "Detalle interior de Casa BOX"
      )
    ],
    quickFacts: ["430 m² cubiertos", "Doble planta", "Piscina"]
  }
];
