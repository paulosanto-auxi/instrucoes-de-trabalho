/* ==========================================================================
   BANCO DE TUTORIAIS
   --------------------------------------------------------------------------
   Para cadastrar um novo tutorial:
   1. Copie um bloco { ... } completo que já existe aqui.
   2. Cole logo depois do último bloco, separando com vírgula.
   3. Troque os textos. Os campos são:

      titulo      Nome do tutorial (como aparece no card)
      descricao   Frase curta explicando o que o tutorial ensina
      categoria   Área do processo. Ex.: "SST", "Financeiro", "RH".
                  Cada categoria nova vira um botão de filtro sozinho.
      ferramentas Lista de sistemas usados. Ex.: ["Gestão 360", "Gmail"]
      passos      Número de passos (somente número, sem aspas)
      duracao     Tempo estimado. Ex.: "2 min"
      adicionado  Data no formato AAAA-MM-DD. Os mais recentes aparecem primeiro.
      link        Hiperlink do tutorial gerado no Scribe (entre aspas)

   Atenção: mantenha as aspas, as vírgulas e os colchetes [ ] exatamente
   como estão. Um erro de pontuação faz o site parar de mostrar os tutoriais.
   ========================================================================== */

const TUTORIAIS = [
  {
    titulo: "Laudos SST - Como Alimentar os Cards no Gestão 360",
    descricao: "Este tutorial apresenta a forma ideal de alimentar e documentar os cards no Gestão 360.",
    categoria: "SST",
    ferramentas: ["Gestão 360", "Gmail"],
    passos: 30,
    duracao: "2 min",
    adicionado: "2026-12-02",
    link: "https://scribehow.com/o/YfTlSYanR7isUinM9C9eQQ/viewer/Laudos_SST__Como_Alimentar_os_Cards_no_Gestao_360__amV7fXTpRBCors1ottNg3A"
  },
   {
    titulo: "Laudos SST - Como salvar os laudos recebidos",
    descricao: "Neste tutorial, você vai aprender como salvar laudos recebidos por e-mail e o passo certo para salvar no gestão 360.",
    categoria: "SST",
    ferramentas: ["Gestão 360", "Gmail"],
    passos: 18,
    duracao: "1 min",
    adicionado: "2026-12-15",
    link: "https://scribehow.com/o/YfTlSYanR7isUinM9C9eQQ/viewer/Laudos_SST__Como_salvar_os_laudos_recebidos__H1gbJ-OFQ7Goh1AompxPHA"
  },
   {
    titulo: "Como alterar o status dos laudos",
    descricao: "Neste tutorial, você vai aprender como alterar o status dos laudos após a contratação ou agendamento de visita.",
    categoria: "SST",
    ferramentas: ["Gestão 360", "Gmail", "Formulário"],
    passos: 19,
    duracao: "2 min",
    adicionado: "2026-12-17",
    link: "https://scribehow.com/o/YfTlSYanR7isUinM9C9eQQ/viewer/Como_alterar_o_status_dos_laudos__DYj4i7kVRpGJ6WntiMa2VA"
  }
   

  /* Exemplo de novo tutorial (copie, descomente e preencha):

  ,{
    titulo: "Nome do tutorial",
    descricao: "Resumo em uma frase.",
    categoria: "SST",
    ferramentas: ["Gestão 360"],
    passos: 12,
    duracao: "3 min",
    adicionado: "2026-12-10",
    link: "https://scribehow.com/viewer/..."
  }
  */
];
