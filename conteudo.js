/* CONTEÚDO DO SITE: edite só este arquivo.
   Campo vazio ('') não aparece no site. */
const CONTEUDO = {
  endereco: '',        // rua, número, bairro, cidade
  whatsapp: '',        // só números, com 55 e DDD. Ex.: '5586999990000'

  // [celebração, dia, hora]
  horarios: [
    ['Santa Missa', '', ''],
    ['Terço', '', ''],
    ['Catequese', '', ''],
  ],

  // [data, título, texto]. Lista vazia esconde a seção.
  avisos: [],

  // História da capela. Escreva entre as crases e pule uma linha entre os parágrafos.
  historia: ``,

  // Coloque os arquivos na pasta imagens. A capa padrão é a foto do altar; preencha fotoCapa para trocar.
  fotoCapa: '',        // Ex.: 'imagens/capela.jpg'
// [arquivo, legenda]
  fotos: [
    ['imagens/ramos.jpg', 'Procissão do Domingo de Ramos, em 29 de março de 2026'],
    ['imagens/visita.jpg', 'Visita de Dom Juarez à comunidade, em 27 de maio'],
  ],

  // Planilha do Google: Arquivo > Compartilhar > Publicar na Web > escolha a aba > CSV.
  // Colunas na mesma ordem das listas acima, com uma linha de cabeçalho.
  planilhaHorarios: '',
  planilhaAvisos: '',
};
