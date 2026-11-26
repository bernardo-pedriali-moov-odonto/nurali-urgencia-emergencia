export const siteConfig = {
  brandName: "Nuráli Odontologia e Estética Orofacial",
  whatsappNumber: "5545991491003",
  whatsappDisplay: "(45) 99149-1003",
  instagramUrl: "https://www.instagram.com/nuraliodontologia/",
  instagramHandle: "@nuraliodontologia",
  address: {
    unitName: "Unidade Foz do Iguaçu",
    street: "Avenida José Maria de Brito, 1474",
    neighborhoodCity: "Foz do Iguaçu – PR",
    city: "Foz do Iguaçu",
    region: "PR",
    zipCode: "85864-320",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Avenida+Jose+Maria+de+Brito+1474+Foz+do+Iguacu+PR+85864320",
    mapsEmbedUrl: "https://maps.google.com/maps?q=Avenida%20Jos%C3%A9%20Maria%20de%20Brito%201474,%20Foz%20do%20Igua%C3%A7u%20-%20PR&t=&z=16&ie=UTF8&iwloc=&output=embed",
    streetViewImage: "/images/clinica-streetview.jpg",
    streetViewEmbedUrl: "",
    streetViewLink: "https://www.google.com/maps/search/?api=1&query=Avenida+Jose+Maria+de+Brito+1474+Foz+do+Iguacu+PR+85864320",
  },
  hours: [
    { days: "Segunda a Sexta", time: "08:00 às 19:00" },
    { days: "Sábado", time: "08:00 às 13:00" },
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
      initial: "A",
      tag: "UM ATENDIMENTO QUE TRANSFORMA",
      quote: "Eu tinha vergonha de sorrir por causa dos meus dentes. Hoje, graças à Nuráli, voltei a sorrir nas fotos e no trabalho.",
      author: "Amanda Silveira",
      role: "PACIENTE DE LENTES DE CONTATO",
      rating: 5,
    },
    {
      initial: "R",
      tag: "SEGURANÇA EM CADA ETAPA",
      quote: "Sempre tive medo de dentista, mas a equipe me deixou extremamente seguro. Fiz um implante e não senti dor alguma. Profissionalismo excepcional.",
      author: "Roberto Campos",
      role: "PACIENTE DE IMPLANTES",
      rating: 5,
    },
    {
      initial: "C",
      tag: "RESULTADOS QUE ENCANTAM",
      quote: "Atenção aos detalhes em outro nível. A Dra. teve a paciência de planejar meu sorriso harmonicamente com meu rosto. Serviço verdadeiramente premium.",
      author: "Carolina Mendes",
      role: "PACIENTE DE HARMONIZAÇÃO",
      rating: 5,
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
