import Container from "@/components/base/Container";
import SocialLinks from "@/components/SocialLinks";

const Footer = () => (
  <footer className="border-t border-border py-8">
    <Container className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
      <div className="flex flex-col items-center gap-3 md:flex-row">
        <img src="/logo-orquidea.svg" alt="" width={40} height={32} loading="lazy" className="h-8 w-auto" />
        <div className="text-sm text-muted-foreground">
          <p className="font-medium text-foreground">Thicode Studio</p>
          <p>© 2026 Thiara Fernandes. Todos os direitos reservados.</p>
        </div>
      </div>
      <SocialLinks />
    </Container>
  </footer>
);

export default Footer;
