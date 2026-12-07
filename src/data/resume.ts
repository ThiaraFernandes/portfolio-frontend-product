export interface Resume {
  /** Caminho a partir de public/, ex.: "/curriculo-thiara-fernandes.pdf" */
  href: string;
  /** Tamanho exibido no botão, ex.: "120 kB" */
  size: string;
}

/** Enquanto for \`null\`, o topo mostra "Fale comigo" no lugar de "Baixar currículo". */
export const resume: Resume | null = {
  href: "/curriculo-thiara-fernandes.pdf",
  size: "22 kB",
};
