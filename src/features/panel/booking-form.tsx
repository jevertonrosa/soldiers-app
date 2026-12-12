"use client";

import { Button } from "@heroui/react";
import { Plus, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useAppDispatch } from "@/store/store-provider";
import {
  availableTimes, barbers, bookingSchema, currency, serviceIds, services,
  type BookingDraft, type Slot,
} from "./booking";
import type { Client } from "./demo-data";
import { addBooking } from "./panel-slice";
import { PanelSelect } from "./panel-select";

export function BookingForm({ clients, date, slots, onSave, onClose }: {
  clients: Client[];
  date: string;
  slots: Slot[];
  onSave: (message: string) => void;
  onClose: () => void;
}) {
  const dispatch = useAppDispatch();
  const [barber, setBarber] = useState<BookingDraft["barber"]>(barbers[0]);
  const [service, setService] = useState<BookingDraft["service"]>(serviceIds[0]);
  const [error, setError] = useState("");
  const times = availableTimes(date, barber, service, slots);
  const selectedService = services[service];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = bookingSchema.safeParse({ ...Object.fromEntries(new FormData(event.currentTarget)), date });
    if (!result.success || !times.includes(result.data.time) || !clients.some((client) => client.id === result.data.clientId)) {
      setError("Confira o cliente, o serviço e o horário disponível.");
      return;
    }

    dispatch(addBooking({ ...result.data, id: crypto.randomUUID(), status: "scheduled" }));
    onSave("Agendamento adicionado.");
  }

  return (
    <form className="panel-booking-form" onSubmit={submit} aria-labelledby="new-booking">
      <div className="panel-section-head">
        <h3 id="new-booking">Novo agendamento</h3>
        <Button isIconOnly variant="ghost" type="button" aria-label="Fechar agendamento" onPress={onClose}><X size={18} /></Button>
      </div>
      <div className="panel-form-grid">
        {clients.length > 1 ? (
          <PanelSelect label="Cliente" name="clientId" required placeholder="Selecionar cliente"
            options={clients.map(({ id, name }) => ({ value: id, label: name }))} />
        ) : <input type="hidden" name="clientId" value={clients[0]?.id ?? ""} />}
        <PanelSelect label="Profissional" name="barber" value={barber} onChange={setBarber}
          options={barbers.map((name) => ({ value: name, label: name }))} />
        <PanelSelect label="Serviço" name="service" value={service} onChange={setService}
          options={serviceIds.map((id) => ({ value: id, label: services[id].name }))} />
        <PanelSelect key={barber + service} label="Horário" name="time" required disabled={!times.length}
          placeholder={times.length ? "Selecionar horário" : "Sem horários livres"}
          options={times.map((time) => ({ value: time, label: time }))} />
      </div>
      <div className="panel-section-head mt-4">
        <span className="panel-muted text-sm">{selectedService.duration} min · {currency.format(selectedService.price)}</span>
        <Button type="submit" className="panel-primary" isDisabled={!times.length}><Plus size={16} /> Confirmar horário</Button>
      </div>
      {error && <p role="alert" className="login-error mt-2">{error}</p>}
    </form>
  );
}
