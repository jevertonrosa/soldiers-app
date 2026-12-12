import Image from "next/image";
import Link from "next/link";
import { Smartphone } from "lucide-react";
import { shop } from "./shop-info";

export function SiteHeader() {
  return (
    <header className="site-header border-b">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-3.5 rounded-md">
          <Image alt="" src={shop.logo} width={48} height={48} className="brand-mark" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-2xl font-bold tracking-[.09em] sm:text-3xl">SOLDIERS</span>
            <span className="mt-1 text-xs font-semibold text-brand-gold">Barber Shop</span>
          </span>
        </Link>
        <details className="install-menu relative">
          <summary className="flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold sm:text-sm">
            <Smartphone size={16} aria-hidden="true" /> Instalar no celular
          </summary>
          <div className="install-instructions absolute right-0 z-10 mt-2 grid w-64 gap-2 rounded-xl p-4 text-sm">
            <p><strong>iPhone</strong> · No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.</p>
            <p><strong>Android</strong> · No Chrome, abra o menu e escolha Adicionar à tela inicial ou Instalar app, se disponível.</p>
          </div>
        </details>
      </div>
    </header>
  );
}
