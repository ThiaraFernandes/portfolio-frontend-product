/**
 * Todos os projetos do portfólio. Para desligar um projeto, remova ou comente o item.
 *
 * Imagens: salve em src/assets/projects/ com o mesmo nome do `slug` (ex.: pacotinho.webp).
 * Use somente prints com dados fictícios.
 */

export type ProjectStatus = "Em uso" | "Piloto com cliente" | "Concluído" | "Em desenvolvimento";

export interface ProjectLinks {
  site?: string;
  codigo?: string;
  case?: string;
}

export interface Project {
  slug: string;
  titulo: string;
  subtitulo: string;
  problema: string;
  solucao: string;
  meuPapel: string;
  /** No máximo 3 */
  destaques: string[];
  stack: string[];
  status: ProjectStatus;
  /** Projeto principal: o card mostra a lista de destaques */
  destaque: boolean;
  /** Descrição da imagem para leitores de tela */
  imagemAlt: string;
  links: ProjectLinks;
  /** Projeto privado não exibe o botão "Código" */
  privado?: boolean;
}

export const projects: Project[] = [
  {
    slug: "gestao-confeccao",
    titulo: "Gestão Confecção",
    subtitulo: "ERP para pequenas confecções",
    problema: "Pedidos, produção, estoque e pagamentos controlados em cadernos e várias planilhas.",
    solucao:
      "Sistema web com o fluxo completo: ficha técnica, pedidos, produção em kanban, estoque, compras, financeiro e usuários com permissões.",
    meuPapel:
      "Levantamento de requisitos com a confecção, regras de negócio, modelagem do banco, front-end e revisão de segurança.",
    destaques: [
      "Módulos integrados: da entrega ao pedido, estoque e financeiro de forma automática",
      "Revisão de segurança (RLS, rate limit e auditoria) com correção dos achados",
      "Em validação com uma confecção real",
    ],
    stack: ["React", "TypeScript", "Vite", "Styled Components", "Supabase", "PostgreSQL", "Edge Functions"],
    status: "Piloto com cliente",
    destaque: true,
    imagemAlt: "Tela do sistema Gestão Confecção",
    links: {},
    privado: true,
  },
  {
    slug: "vitrine-joias",
    titulo: "Vitrine Virtual",
    subtitulo: "Catálogo online para joalheria",
    problema: "Uma pequena loja de joias vende pelas redes sociais sem um catálogo organizado das peças.",
    solucao:
      "Vitrine com busca, filtros por categoria e pedido pelo WhatsApp com mensagem pronta, mais um painel privado para cadastrar peças e controlar comprovantes.",
    meuPapel: "Levantamento de requisitos e desenvolvimento do sistema.",
    destaques: [],
    stack: ["React", "TypeScript", "Vite", "Styled Components", "Supabase"],
    status: "Em desenvolvimento",
    destaque: false,
    imagemAlt: "Tela da Vitrine Virtual de joias",
    links: {},
    privado: true,
  },
  {
    slug: "pacotinho",
    titulo: "Pacotinho",
    subtitulo: "Controle de pacotes de sessões",
    problema: "Pacotes pré-pagos controlados editando e fixando mensagens no WhatsApp a cada atendimento.",
    solucao:
      "App web que cadastra pacotes, gera as sessões pela frequência e compartilha com o paciente um link fixo que se atualiza sozinho.",
    meuPapel:
      "A ideia nasceu de uma dor real minha, que ainda é a de uma psicóloga. Fiz o produto, o UX, o desenvolvimento e a privacidade.",
    destaques: ["Em uso real", "Link público com prévia no WhatsApp", "Link com token revogável e cuidados de LGPD"],
    stack: ["React", "TypeScript", "Vite", "Supabase", "Vercel"],
    status: "Em uso",
    destaque: false,
    imagemAlt: "Tela do aplicativo Pacotinho",
    links: {},
    privado: true,
  },
  {
    slug: "gestao-academia",
    titulo: "Gestão de Academia",
    subtitulo: "App mobile com versão web",
    problema: "Alunos, mensalidades, treinos e despesas precisavam ser acompanhados em um só lugar.",
    solucao:
      "App para cadastrar alunos, acompanhar mensalidades, montar fichas de treino, lançar despesas e gerar o relatório mensal em PDF.",
    meuPapel: "Requisitos com o cliente, BRD, histórias de usuário, BPMN, protótipo no Figma e desenvolvimento.",
    destaques: ["Em uso diário na academia", "Do levantamento de requisitos ao app em produção"],
    stack: ["React Native", "Expo Router", "TypeScript", "Redux", "Supabase"],
    status: "Em uso",
    destaque: false,
    imagemAlt: "Tela do app Gestão de Academia",
    links: {
      case: "https://thiara-programacao.notion.site/Aplicativo-Gest-o-de-Academia-39596a760c9d80b0970edc16e562fa73?source=copy_link",
    },
    privado: true,
  },
];
