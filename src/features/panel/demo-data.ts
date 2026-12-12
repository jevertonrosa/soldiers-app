import type { Account } from "@/features/auth/account";
import { addDays, weekday, type Booking, type Slot } from "./booking";

export type Client = { id: string; name: string; phone: string };
type Expense = { id: string; label: string; value: number };

const customers: Client[] = [
  { id: "customer-demo", name: "Gabriel Santos", phone: "(51) 00000-0001" },
  { id: "rafael", name: "Rafael Martins", phone: "(51) 00000-0002" },
  { id: "lucas", name: "Lucas Almeida", phone: "(51) 00000-0003" },
  { id: "bruno", name: "Bruno Costa", phone: "(51) 00000-0004" },
];

const demoExpenses: Expense[] = [
  { id: "supplies", label: "Lâminas e descartáveis", value: 30 },
  { id: "products", label: "Produtos de finalização", value: 20 },
];

export type PanelData = {
  days: string[];
  clients: Client[];
  bookings: Booking[];
  busy: Slot[];
  expenses: Expense[];
};

export function demoData(account: Account): PanelData {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const day = weekday(today);
  const start = day >= 2 && day <= 6 ? today : addDays(today, (2 - day + 7) % 7);
  const days = Array.from({ length: 12 }, (_, index) => addDays(start, index)).filter((date) => weekday(date) >= 2 && weekday(date) <= 6);
  const bookings: Booking[] = [
    { id: "demo-1", clientId: "rafael", barber: "Jeverton", date: days[0], time: "14:00", service: "cabelo-barba", status: "completed" },
    { id: "demo-2", clientId: "lucas", barber: "Gilson", date: days[0], time: "14:30", service: "cabelo", status: "completed" },
    { id: "demo-3", clientId: "customer-demo", barber: "Jeverton", date: days[0], time: "15:30", service: "cabelo", status: "scheduled" },
    { id: "demo-4", clientId: "bruno", barber: "Gilson", date: days[0], time: "16:00", service: "barba", status: "scheduled" },
    { id: "demo-5", clientId: "rafael", barber: "Jeverton", date: days[1], time: "16:00", service: "completo", status: "scheduled" },
  ];

  if (account.role === "owner") return { days, clients: customers, bookings, busy: [], expenses: demoExpenses };
  return {
    days,
    clients: customers.filter((client) => client.id === account.id),
    bookings: bookings.filter((booking) => booking.clientId === account.id),
    busy: bookings.filter((booking) => booking.clientId !== account.id && booking.status !== "cancelled")
      .map(({ date, time, barber, service }) => ({ date, time, barber, service })),
    expenses: [],
  };
}
