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
    streetViewLink: "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=-25.516244,-54.573798",
  },
  hours: [
    { days: "Segunda a Sexta", time: "09:00 às 19:00" },
    { days: "Sábado", time: "09:00 às 15:00" },
  ],
  emergencyHours: {
    label: "Emergências",
    detail: "Atendimento até às 23:00",
    fullText: "Emergências: Atendimento até às 23:00",
    heroBadge: "Emergências até 23h",
    locationPill: "Emergências: até às 23:00",
  },
  specialSchedule: {
    label: "Especial de Fim de Ano",
    detail: "Atendimento também aos Domingos durante este final de ano",
    fullText: "Especial de Fim de Ano: Atendimento também aos Domingos durante este final de ano",
    heroBadge: "Atendimento aos Domingos neste fim de ano",
    locationNotice: "Fim de Ano: atendimento também aos Domingos",
  },
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Nurali+Odontologia+Avenida+Jose+Maria+de+Brito+1474+Foz+do+Iguacu+PR",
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
      id: "google-review-caren-medeiros",
      author: "Caren Medeiros",
      rating: 5,
      dateLabel: "2 meses atrás",
      quote:
        "Uma clinica com O conceito de Atender as reais necessidades do Cliente,com Profissionais de Excelência no Atendimento e resolução conforme o paciente, deseja com saúde e estetica no sorriso.Muito Obrigada a Clínica Nurali.",
      verifiedSource: "Avaliação no Google",
    },
    {
      id: "google-review-rania-omais",
      author: "Rania Omais",
      rating: 5,
      dateLabel: "11 meses atrás",
      quote:
        "Ótimo atendimento, com profissionais muito dedicados e atenciosos, em um ambiente muito agradável e moderno",
      verifiedSource: "Avaliação no Google",
    },
    {
      id: "google-review-cintia-karla",
      author: "Cintia Karla",
      rating: 5,
      dateLabel: "11 meses atrás",
      quote:
        "Ambiente incrível, super bem equipado com tudo da melhor qualidade! Profissionais incríveis e muito atenciosos! Recomendo de olhos fechados!",
      verifiedSource: "Avaliação no Google",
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
