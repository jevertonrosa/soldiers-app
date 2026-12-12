import { redirect } from "next/navigation";
import { getAccount } from "@/features/auth/session";
import { demoData } from "@/features/panel/demo-data";
import { Panel } from "@/features/panel/panel";
import { StoreProvider } from "@/store/store-provider";

export default async function PanelPage() {
  const account = await getAccount();
  if (!account) redirect("/");

  const data = demoData(account);
  return (
    <StoreProvider key={account.id} bookings={data.bookings}>
      <Panel account={account} data={data} />
    </StoreProvider>
  );
}
