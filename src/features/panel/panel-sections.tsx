"use client";

import { CircleUserRound, Search } from "lucide-react";
import { useState } from "react";
import { useAppSelector } from "@/store/store-provider";
import { barbers, currency, services } from "./booking";
import type { PanelData } from "./demo-data";

export function Clients({ clients }: { clients: PanelData["clients"] }) {
  const [query, setQuery] = useState("");
  const bookings = useAppSelector((state) => state.bookings);
  const term = query.trim().toLocaleLowerCase("pt-BR");
  const matches = clients.filter(({ name, phone }) => name.toLocaleLowerCase("pt-BR").includes(term) || phone.includes(term));

  return (
    <section aria-labelledby="clients-heading">
      <div className="panel-section-head">
        <div><h2 id="clients-heading">Clientes</h2><p className="panel-muted mt-1 text-sm">Contatos e histórico de atendimentos.</p></div>
        <label className="panel-search"><Search size={17} aria-hidden="true" /><span className="sr-only">Buscar clientes</span>
          <input type="search" placeholder="Buscar clientes" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
      </div>
      <div className="panel-surface mt-5">
        {matches.length === 0 ? <p className="panel-empty">Nenhum cliente encontrado.</p> : <ul className="panel-rows">
          {matches.map((client) => {
            const visits = bookings.filter(({ clientId, status }) => clientId === client.id && status === "completed").length;
            return <li className="panel-client-row" key={client.id}>
              <CircleUserRound size={24} aria-hidden="true" className="text-brand-gold" />
              <div><p className="font-semibold">{client.name}</p><p className="panel-muted mt-1 text-sm">{client.phone}</p></div>
              <p className="panel-muted text-right text-sm">{visits} {visits === 1 ? "visita concluída" : "visitas concluídas"}</p>
            </li>;
          })}
        </ul>}
      </div>
    </section>
  );
}

export function Finance({ expenses }: { expenses: PanelData["expenses"] }) {
  const bookings = useAppSelector((state) => state.bookings);
  const completed = bookings.filter(({ status }) => status === "completed");
  const pending = bookings.filter(({ status }) => status === "scheduled");
  const total = completed.reduce((sum, booking) => sum + services[booking.service].price, 0);
  const forecast = pending.reduce((sum, booking) => sum + services[booking.service].price, 0);
  const costs = expenses.reduce((sum, expense) => sum + expense.value, 0);

  return (
    <section aria-labelledby="finance-heading">
      <h2 id="finance-heading">Financeiro</h2>
      <p className="panel-muted mt-1 text-sm">Balanço dos atendimentos e despesas da demonstração.</p>
      <dl className="panel-surface panel-totals mt-5">
        {([["Receita realizada", total], ["A receber", forecast], ["Despesas", costs], ["Saldo realizado", total - costs]] as const).map(([label, amount]) => (
          <div key={label}><dt>{label}</dt><dd>{currency.format(amount)}</dd></div>
        ))}
      </dl>
      <div className="panel-finance-grid mt-5">
        <div className="panel-surface">
          <div className="panel-surface-head"><h3>Receita por profissional</h3></div>
          <dl className="panel-rows">
            {barbers.map((name) => <div className="panel-value-row" key={name}>
              <dt>{name}</dt><dd>{currency.format(completed.reduce((sum, booking) => sum + (booking.barber === name ? services[booking.service].price : 0), 0))}</dd>
            </div>)}
          </dl>
        </div>
        <div className="panel-surface">
          <div className="panel-surface-head"><h3>Despesas registradas</h3></div>
          <dl className="panel-rows">
            {expenses.map((expense) => <div className="panel-value-row" key={expense.id}><dt>{expense.label}</dt><dd>{currency.format(expense.value)}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Profile({ client }: { client: PanelData["clients"][number] }) {
  return (
    <section aria-labelledby="profile-heading">
      <h2 id="profile-heading">Meu perfil</h2>
      <dl className="panel-surface panel-rows mt-5">
        <div className="panel-value-row"><dt>Nome</dt><dd>{client.name}</dd></div>
        <div className="panel-value-row"><dt>Telefone</dt><dd>{client.phone}</dd></div>
      </dl>
    </section>
  );
}
