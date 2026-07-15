import goianiaFachada from "../assets/images/goiania-fachada.jpeg";
import goianiaJardim from "../assets/images/goiania-jardim.jpeg";
import casaMl from "../assets/images/casa-ml-anapolis.jpeg";
import posto from "../assets/images/posto-castelo-branco.jpeg";

export const projects = [
  {
    id: "goiania-244",
    name: "Residência Goiânia",
    location: "Goiânia - GO",
    area: "244,10 m²",
    images: [goianiaFachada, goianiaJardim],
    featured: true,
    description:
      "Projetada para transmitir a sensação gostosa de estar em contato com a natureza. Um jardim central com chafariz é o refúgio da casa, cercado por tons terrosos que dão elegância ao projeto. Na sala de TV, um painel ripado em madeira combinado com cinza laqueado oculta o acesso ao hall íntimo — um detalhe que dá charme ao ambiente e, junto com a iluminação, transmite calma e paz aos moradores.",
  },
  {
    id: "casa-ra-680",
    name: "Casa R & A",
    location: "Goiânia - GO",
    area: "680,00 m²",
    images: [],
    featured: false,
    description:
      "Residência unifamiliar totalmente integrada com a natureza, em terreno de 5.000 m². A entrada discreta entre ripados de madeira garante charme e privacidade, enquanto os grandes vidros conectam os ambientes internos à paisagem externa.",
  },
  {
    id: "casa-ml-250",
    name: "Casa M & L",
    location: "Anápolis - GO",
    area: "250,00 m²",
    images: [casaMl],
    featured: false,
    description:
      "Fachada que une concreto aparente, tijolinho e madeira, com paisagismo pontual valorizando a volumetria. Ambientes integrados trazem funcionalidade e sensação de acolhimento.",
  },
  {
    id: "posto-castelo-branco",
    name: "Posto Castelo Branco",
    location: "Anápolis - GO",
    area: "Projeto Comercial",
    images: [posto],
    featured: false,
    description:
      "Loja de conveniência compacta e funcional, com estrutura metálica e vidro, forro vinílico e toque de tijolinho aparente harmonizando com a edificação existente.",
  },
];

export const featuredProject = projects.find((p) => p.featured);
