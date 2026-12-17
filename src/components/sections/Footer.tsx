import Image from "next/image";
import { site } from "@/config/site";
import { Logo } from "@/components/brand/Logo";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";

export function Footer() {
  const year = new Date().getFullYear();
  const a = site.address;
  return (
    <footer className="fundo-argento-escuro pb-28 pt-14 text-white md:pb-12 md:pt-20">
      <div className="container-page">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2 md:gap-12 md:pb-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a
              href="#inicio"
              aria-label={`${site.name}, voltar ao início`}
              className="inline-block transition-opacity hover:opacity-85"
            >
              <Logo label={null} className="h-20 text-white md:h-28" />
            </a>
            <p className="mt-5 max-w-xs leading-relaxed text-mist md:mt-6">{site.tagline}</p>
          </div>

          <nav aria-label="Rodapé" className="hidden md:block lg:col-span-2">
            <h2 className="text-xs uppercase tracking-[var(--tracking-label)] text-ouro">Navegação</h2>
            <ul className="mt-5 space-y-1">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="inline-flex min-h-10 items-center text-mist transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Endereço e horário ficam só no desktop: no mobile já constam na seção Localização */}
          <div className="hidden md:block lg:col-span-3">
            <h2 className="text-xs uppercase tracking-[var(--tracking-label)] text-ouro">Endereço</h2>
            <address className="mt-5 not-italic leading-relaxed text-mist">
              {a.street}, {a.complement}
              <br />
              {a.building}
              <br />
              {a.neighborhood}, {a.city} – {a.state}
              <br />
              {a.postalCode}
            </address>
            <h2 className="mt-8 text-xs uppercase tracking-[var(--tracking-label)] text-ouro">Horário</h2>
            <ul className="mt-4 space-y-0.5 text-sm leading-relaxed text-mist">
              {site.horario.map((h) => (
                <li key={h.dias}>
                  {h.dias}: <span className="text-white/90">{h.horas}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs uppercase tracking-[var(--tracking-label)] text-ouro">Contato</h2>
            <ul className="mt-5 space-y-1">
              <li>
                <a
                  href={site.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-3 text-mist transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="size-4 text-ouro" />
                  {site.whatsapp.display}
                </a>
              </li>
              <li>
                <a
                  href={site.social.clinic.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-3 text-mist transition-colors hover:text-white"
                >
                  <InstagramIcon className="size-4 text-ouro" />
                  {site.social.clinic.handle}
                </a>
              </li>
              <li>
                <a
                  href={site.social.doctor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-3 text-mist transition-colors hover:text-white"
                >
                  <InstagramIcon className="size-4 text-ouro" />
                  {site.social.doctor.handle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-10 text-sm md:flex-row md:items-start md:justify-between">
          <div className="space-y-1.5">
            <p className="text-white">{site.registries}</p>
            <p className="text-mist">
              Responsável técnico: {site.doctor.name} – {site.doctor.cro}
            </p>
          </div>
          <div className="space-y-1.5 text-mist md:text-right">
            <p>
              © {year} {site.name}. Todos os direitos reservados.
            </p>
            <p className="flex items-center gap-3 md:justify-end">
              <span>Desenvolvido por</span>
              <a
                href={site.credit.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.credit.name} (abre em nova aba)`}
                className="inline-flex min-h-11 items-center opacity-85 transition-opacity hover:opacity-100"
              >
                <Image
                  src={site.credit.logo.src}
                  alt={site.credit.name}
                  width={site.credit.logo.width}
                  height={site.credit.logo.height}
                  sizes="110px"
                  className="h-7 w-auto"
                />
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
