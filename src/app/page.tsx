import Image from "next/image";
import { redirect } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { shop } from "@/components/shop-info";
import { LoginForm } from "@/features/auth/login-form";
import { getAccount } from "@/features/auth/session";
import { StoreProvider } from "@/store/store-provider";

export default async function HomePage() {
  if (await getAccount()) redirect("/painel");

  return (
    <>
      <SiteHeader />
      <main className="entry-area grid flex-1 place-items-center px-4 py-9 sm:px-6 sm:py-12">
        <section aria-labelledby="access-title" className="owner-card w-full max-w-[28rem] rounded-2xl px-6 py-7 sm:px-8 sm:py-8">
          <div className="mb-7 text-center">
            <Image alt={shop.name} src={shop.logo} width={104} height={104} className="brand-mark mx-auto" priority />
            <h1 id="access-title" className="mt-4 font-display text-[2.875rem] leading-[.98] font-bold uppercase sm:text-[3.25rem]">
              Acesse sua conta
            </h1>
            <p className="mx-auto mt-3 max-w-[34ch] text-sm leading-relaxed text-brand-muted">
              Entre para acessar a agenda da Soldiers.
            </p>
          </div>
          <StoreProvider><LoginForm /></StoreProvider>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
