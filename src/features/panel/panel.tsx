"use client";

import { Tabs } from "@heroui/react";
import { CalendarDays, CircleUserRound, LogOut, UsersRound, Wallet } from "lucide-react";
import Image from "next/image";
import { shop } from "@/components/shop-info";
import { signOut } from "@/features/auth/actions";
import type { Account } from "@/features/auth/account";
import { Agenda } from "./agenda";
import type { PanelData } from "./demo-data";
import { Clients, Finance, Profile } from "./panel-sections";

export function Panel({ account, data }: { account: Account; data: PanelData }) {
  const owner = account.role === "owner";

  return (
    <main className="panel-app flex-1">
      <header className="panel-header">
        <div className="panel-width flex items-center justify-between gap-3 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <Image alt="" src={shop.logo} width={40} height={40} className="brand-mark shrink-0" />
            <div className="min-w-0">
              <p className="font-display text-2xl leading-none font-bold tracking-[.08em]">SOLDIERS</p>
              <p className="panel-muted mt-1 text-xs">Barber Shop</p>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="text-right">
              <p className="text-sm font-semibold">{account.name}</p>
              <p className="panel-muted text-xs">{account.label}</p>
            </div>
            <form action={signOut}>
              <button className="panel-sign-out" type="submit"><LogOut size={16} aria-hidden="true" /> Sair</button>
            </form>
          </div>
        </div>
      </header>

      <div className="panel-width panel-content">
        <div className="panel-section-head panel-intro">
          <h1>Painel Soldiers</h1>
          <span className="panel-demo">Dados simulados</span>
        </div>
        <Tabs defaultSelectedKey="agenda" className="panel-tabs">
          <Tabs.List aria-label="Áreas do painel" className="panel-tab-list">
            <Tabs.Tab id="agenda" className="panel-tab"><CalendarDays size={17} /> Agenda</Tabs.Tab>
            {owner ? <>
              <Tabs.Tab id="clientes" className="panel-tab"><UsersRound size={17} /> Clientes</Tabs.Tab>
              <Tabs.Tab id="financeiro" className="panel-tab"><Wallet size={17} /> Financeiro</Tabs.Tab>
            </> : <Tabs.Tab id="perfil" className="panel-tab"><CircleUserRound size={17} /> Meu perfil</Tabs.Tab>}
          </Tabs.List>
          <Tabs.Panel id="agenda" className="panel-tab-content" shouldForceMount><Agenda data={data} owner={owner} /></Tabs.Panel>
          {owner ? <>
            <Tabs.Panel id="clientes" className="panel-tab-content"><Clients clients={data.clients} /></Tabs.Panel>
            <Tabs.Panel id="financeiro" className="panel-tab-content"><Finance expenses={data.expenses} /></Tabs.Panel>
          </> : <Tabs.Panel id="perfil" className="panel-tab-content"><Profile client={data.clients[0]} /></Tabs.Panel>}
        </Tabs>
      </div>
    </main>
  );
}
