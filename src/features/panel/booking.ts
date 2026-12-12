import { z } from "zod";

export const barbers = ["Jeverton", "Gilson"] as const;
export const serviceIds = ["cabelo", "barba", "sobrancelha", "cabelo-barba", "cabelo-sobrancelha", "completo"] as const;
export const services = {
  cabelo: { name: "Cabelo", price: 40, duration: 30 },
  barba: { name: "Barba", price: 35, duration: 30 },
  sobrancelha: { name: "Sobrancelha", price: 20, duration: 30 },
  "cabelo-barba": { name: "Cabelo e barba", price: 60, duration: 60 },
  "cabelo-sobrancelha": { name: "Cabelo e sobrancelha", price: 55, duration: 60 },
  completo: { name: "Cabelo, barba e sobrancelha", price: 70, duration: 60 },
} satisfies Record<(typeof serviceIds)[number], { name: string; price: number; duration: number }>;

export const bookingSchema = z.object({
  clientId: z.string().min(1, "Selecione um cliente."),
  barber: z.enum(barbers),
  service: z.enum(serviceIds),
  date: z.iso.date(),
  time: z.string().regex(/^\d{2}:\d{2}$/),
});

export type BookingDraft = z.infer<typeof bookingSchema>;
export type Status = "scheduled" | "completed" | "cancelled";
export type Booking = BookingDraft & { id: string; status: Status };
export type Slot = Pick<BookingDraft, "barber" | "date" | "time" | "service">;

export const statusLabels: Record<Status, string> = {
  scheduled: "Agendado",
  completed: "Concluído",
  cancelled: "Cancelado",
};

export const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "UTC",
  weekday: "long",
  day: "numeric",
  month: "long",
});

export function formatDate(date: string) {
  return dateFormat.format(new Date(date + "T12:00:00Z"));
}

export function addDays(date: string, days: number) {
  const next = new Date(date + "T12:00:00Z");
  next.setUTCDate(next.getUTCDate() + days);
  return next.toISOString().slice(0, 10);
}

export function weekday(date: string) {
  return new Date(date + "T12:00:00Z").getUTCDay();
}

function minutes(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  return 60 * hour + minute;
}

export function availableTimes(date: string, barber: Slot["barber"], service: Slot["service"], slots: Slot[]) {
  const day = weekday(date);
  const hours: [string, string][] = [];
  if (day === 5) hours.push(["10:00", "11:30"]);
  if (day === 6) hours.push(["09:00", "11:30"], ["14:00", "18:30"]);
  if (day === 2 || day === 3) hours.push(["14:00", "19:30"]);
  if (day === 4 || day === 5) hours.push(["14:00", "20:30"]);

  const duration = services[service].duration;
  const occupied = slots.filter((slot) => slot.date === date && slot.barber === barber);
  const times: string[] = [];
  for (const [open, close] of hours) {
    for (let start = minutes(open); start + duration <= minutes(close); start += 30) {
      const overlaps = occupied.some((slot) => {
        const occupiedStart = minutes(slot.time);
        return start < occupiedStart + services[slot.service].duration && occupiedStart < start + duration;
      });
      if (overlaps) continue;
      times.push([Math.floor(start / 60), start % 60].map((part) => String(part).padStart(2, "0")).join(":"));
    }
  }
  return times;
}
