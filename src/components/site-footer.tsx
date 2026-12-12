import { MapPin } from "lucide-react";
import { shop } from "./shop-info";

export function SiteFooter() {
  return (
    <footer className="site-footer border-t px-5 py-5 text-center">
      <p className="text-sm font-semibold">{shop.name} <span aria-hidden="true">·</span> {shop.owners}</p>
      <address className="mt-2 flex items-start justify-center gap-1.5 text-xs leading-relaxed text-brand-gold not-italic">
        <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
        <span>{shop.address} · {shop.location}</span>
      </address>
      <ul aria-label="Horário de atendimento" className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-brand-muted">
        {shop.hours.map((slot) => <li key={slot}>{slot}</li>)}
      </ul>
    </footer>
  );
}
