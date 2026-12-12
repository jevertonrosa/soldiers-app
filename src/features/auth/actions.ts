"use server";

import { demoCredentials } from "./account";
import { redirect } from "next/navigation";
import { loginSchema, type LoginErrors } from "./login-schema";
import { closeSession, getSessionSecret, openSession, sameValue } from "./session";

export type LoginFailure = { message?: string; fields?: LoginErrors };

export async function signIn(form: FormData): Promise<LoginFailure> {
  const values = loginSchema.safeParse({
    login: form.get("login"),
    password: form.get("password"),
  });

  if (!values.success) return { fields: values.error.flatten().fieldErrors };

  const secret = getSessionSecret();
  if (!secret) return { message: "O acesso ainda precisa ser configurado." };

  const credential = demoCredentials().find(({ login }) => login && sameValue(values.data.login, login));
  if (!credential?.password || !sameValue(values.data.password, credential.password)) {
    return { message: "Login ou senha inválidos." };
  }

  await openSession(secret, credential.account);
  redirect("/painel");
}

export async function signOut() {
  await closeSession();
  redirect("/");
}
