import Button from "@/components/base/Button";

const NotFound = () => (
  <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-5 text-center">
    <h1 className="text-h2">Página não encontrada</h1>
    <p className="text-lead text-muted-foreground">O endereço que você abriu não existe neste portfólio.</p>
    <Button href="/">Voltar ao início</Button>
  </main>
);

export default NotFound;
