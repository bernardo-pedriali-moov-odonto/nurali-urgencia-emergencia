export const siteConfig = {
  brandName: "Nuráli Odontologia e Estética Orofacial",
  whatsappNumber: "5511967408035",
  whatsappDisplay: "(11) 96740-8035",
  instagramUrl: "https://www.instagram.com/nuraliodontologia/",
  instagramHandle: "@nuraliodontologia",
  address: {
    street: "[PLACEHOLDER: Endereço completo da clínica, nº e complemento]",
    neighborhoodCity: "[PLACEHOLDER: Bairro — São Paulo, SP]",
    zipCode: "[PLACEHOLDER: CEP 00000-000]",
    mapsEmbedUrl: "",
    mapsLink: "[PLACEHOLDER: Link do Google Maps]",
    parkingInfo: "[PLACEHOLDER: Informação sobre estacionamento / acesso]",
  },
  hours: [
    { days: "Segunda a Sexta", time: "[PLACEHOLDER: 08h às 19h]" },
    { days: "Sábado", time: "[PLACEHOLDER: 08h às 13h]" },
  ],
  legal: {
    croClinic: "[PLACEHOLDER: CRO-PR CL-00000]",
    technicalDirector: "Responsável Técnico: Dr. Mohamed — CRO-PR 000", // PLACEHOLDER: substituir pelo CRO definitivo
  },
  doctors: [
    {
      id: "dr-mohamed",
      name: "Dr. Mohamed",
      role: "Responsável Técnico",
      cro: "CRO-PR 000", // PLACEHOLDER: substituir pelo número definitivo
      croIsPlaceholder: true,
      specialty: "Implantodontista",
      shortBio: "Responsável técnico da clínica, com atuação focada em implantodontia, resolução ágil de urgências e procedimentos seguros com equipamentos de ponta.",
      photo: "/images/equipe-dr-mohamed.webp",
    },
    {
      id: "dra-hanin",
      name: "Dra. Hanin",
      role: "Corpo Clínico",
      cro: "CRO-PR 36185",
      croIsPlaceholder: false,
      specialty: "Especialista em HOF",
      shortBio: "Especialista em Harmonização Orofacial e cuidado odontológico humanizado, aliando materiais de alta performance, precisão técnica e resultados naturais.",
      photo: "/images/equipe-dr-hania.webp",
    },
  ],
  gallery: [
    {
      src: "/images/estrutura-consultorio.webp",
      title: "Consultório",
      scene: "Foto ampla do consultório, com iluminação natural e acabamento acolhedor",
    },
    {
      src: "/images/estrutura-equipamentos.webp",
      title: "Equipamentos",
      scene: "Detalhe dos equipamentos odontológicos modernos utilizados no diagnóstico",
    },
    {
      src: "/images/estrutura-recepcao.webp",
      title: "Recepção",
      scene: "Recepção da clínica organizada, confortável e com identidade Nuráli",
    },
  ],
  treatments: [
    "Limpeza",
    "Restauração",
    "Tratamento de Canal",
    "Extração",
    "Prótese",
    "Tratamento Ortodôntico",
    "Facetas",
    "Harmonização Facial",
  ],
  testimonials: [
    {
      quote: "[PLACEHOLDER: inserir depoimento real autorizado sobre rapidez]",
      context: "[PLACEHOLDER: rapidez no atendimento]",
    },
    {
      quote: "[PLACEHOLDER: inserir depoimento real autorizado sobre alívio da dor]",
      context: "[PLACEHOLDER: alívio da dor]",
    },
    {
      quote: "[PLACEHOLDER: inserir depoimento real autorizado sobre acolhimento]",
      context: "[PLACEHOLDER: cuidado e acolhimento]",
    },
  ],
  paymentInfo:
    "[PLACEHOLDER: Condições de pagamento / parcelamento / atendimento particular ou convênios]",
  whatsappMessages: {
    default:
      "Olá! Vim pelo site da Nuráli e gostaria de agendar uma avaliação.",
    emergency:
      "Olá! Preciso de atendimento odontológico de emergência. Qual o próximo horário disponível?",
    symptomPrefix:
      "Olá! Preciso de atendimento odontológico de urgência. Estou com: ",
    treatmentPrefix:
      "Olá! Gostaria de mais informações e agendar uma avaliação para: ",
  },
};
