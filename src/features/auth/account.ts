export const profiles = {
  owner: { id: "owner", role: "owner", name: "Equipe Soldiers", label: "Proprietário" },
  customer: { id: "customer-demo", role: "customer", name: "Gabriel Santos", label: "Cliente" },
} as const;

export type Role = keyof typeof profiles;
export type Account = (typeof profiles)[Role];

export function isRole(value: string): value is Role {
  return Object.hasOwn(profiles, value);
}

export function demoCredentials() {
  return [
    { account: profiles.owner, login: process.env.SOLDIERS_OWNER_LOGIN, password: process.env.SOLDIERS_OWNER_PASSWORD },
    { account: profiles.customer, login: process.env.SOLDIERS_CUSTOMER_LOGIN, password: process.env.SOLDIERS_CUSTOMER_PASSWORD },
  ];
}
