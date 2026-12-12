"use client";

import { Button } from "@heroui/react";
import { CalendarDays, Check, Plus, X } from "lucide-react";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store-provider";
import { barbers, currency, formatDate, services, statusLabels, type Status } from "./booking";
import { BookingForm } from "./booking-form";
import type { PanelData } from "./demo-data";
import { setBookingStatus } from "./panel-slice";
import { PanelSelect } from "./panel-select";

const weekday = new Intl.DateTimeFormat("pt-BR", { weekday: "short", timeZone: "UTC" });
const barberOptions = [
  { value: "all", label: "Todos os profissionais" },
  ...barbers.map((name) => ({ value: name, label: name })),
];
const month = new Intl.DateTimeFormat("pt-BR", { month: "short", timeZone: "UTC" });

export function Agenda({ data, owner }: { data: PanelData; owner: boolean }) {
  const bookings = useAppSelector((state) => state.bookings);
  const dispatch = useAppDispatch();
  const [date, setDate] = useState(data.days[0]);
  const [barber, setBarber] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const entries = bookings.filter((booking) => booking.date === date && (barber === "all" || booking.barber === barber))
    .sort((first, second) => first.time.localeCompare(second.time));
  const slots = [...data.busy, ...bookings.filter((booking) => booking.status !== "cancelled")];

  function selectDate(day: string) {
    setDate(day);
    setMessage("");
  }

  function updateStatus(id: string, status: Status) {
    dispatch(setBookingStatus({ id, status }));
    setMessage(status === "cancelled" ? "Horário cancelado." : "Atendimento concluído.");
  }

  return (
    <section aria-labelledby="agenda-heading">
      <div className="panel-section-head">
        <div>
          <h2 id="agenda-heading">{owner ? "Agenda" : "Meus agendamentos"}</h2>
          <p className="panel-muted mt-1 text-sm">{owner ? "Acompanhe os atendimentos da barbearia." : "Consulte seus horários ou agende um atendimento."}</p>
        </div>
        <Button className="panel-primary" onPress={() => { setMessage(""); setShowForm(true); }} aria-expanded={showForm}>
          <Plus size={17} aria-hidden="true" /> {owner ? "Novo agendamento" : "Agendar horário"}
        </Button>
      </div>

      <div className="panel-days" role="group" aria-label="Dia da agenda">
        {data.days.map((day) => {
          const value = new Date(day + "T12:00:00Z");
          return (
            <Button key={day} variant="ghost" className="panel-day" aria-label={formatDate(day)} aria-pressed={date === day} onPress={() => selectDate(day)}>
              <span>{weekday.format(value).replace(".", "")}</span>
              <strong>{value.getUTCDate()}</strong>
              <span>{month.format(value).replace(".", "")}</span>
            </Button>
          );
        })}
      </div>

      {showForm && <BookingForm key={date} clients={data.clients} date={date} slots={slots}
        onClose={() => setShowForm(false)} onSave={(status) => { setShowForm(false); setBarber("all"); setMessage(status); }} />}
      <div role="status" className={message ? "panel-feedback" : "sr-only"}>{message}</div>

      <div className="panel-surface">
        <div className="panel-section-head panel-surface-head">
          <div className="flex min-w-0 items-center gap-3">
            <CalendarDays size={19} className="shrink-0 text-brand-gold" aria-hidden="true" />
            <div>
              <h3 className="capitalize">{formatDate(date)}</h3>
              <p className="panel-muted text-xs">{entries.length} {entries.length === 1 ? "atendimento" : "atendimentos"}</p>
            </div>
          </div>
          {owner && <div className="panel-filter">
            <PanelSelect label="Filtrar por profissional" hideLabel value={barber} onChange={setBarber} options={barberOptions} />
          </div>}
        </div>

        {entries.length === 0 ? <p className="panel-empty">Nenhum agendamento para este dia.</p> : (
          <ul className="panel-rows">
            {entries.map((booking) => {
              const service = services[booking.service];
              const customer = data.clients.find((client) => client.id === booking.clientId);
              return (
                <li key={booking.id} className="panel-booking-row">
                  <time className="panel-time" dateTime={booking.time}>{booking.time}</time>
                  <div className="min-w-0">
                    <p className="font-semibold">{owner ? customer?.name : service.name}</p>
                    <p className="panel-muted mt-1 text-sm">{owner ? service.name + " · " : ""}{booking.barber}</p>
                  </div>
                  <span className="panel-price">{currency.format(service.price)}</span>
                  <span className="panel-status" data-status={booking.status}>{statusLabels[booking.status]}</span>
                  <div className="panel-row-actions">
                    {booking.status === "scheduled" && <>
                      {owner && <Button type="button" variant="ghost" isIconOnly className="panel-icon-button" aria-label={"Concluir atendimento às " + booking.time} onPress={() => updateStatus(booking.id, "completed")}><Check size={17} /></Button>}
                      <Button type="button" variant="ghost" isIconOnly className="panel-icon-button" aria-label={"Cancelar atendimento às " + booking.time} onPress={() => updateStatus(booking.id, "cancelled")}><X size={17} /></Button>
                    </>}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
