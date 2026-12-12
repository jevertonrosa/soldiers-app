"use client";

import { Button, FieldError, Input, Label, TextField } from "@heroui/react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useState, useTransition, type FormEvent } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store-provider";
import { signIn } from "./actions";
import { loginSchema } from "./login-schema";
import { clearFailure, submissionFailed } from "./login-slice";

export function LoginForm() {
  const [revealed, setRevealed] = useState(false);
  const [pending, startTransition] = useTransition();
  const failure = useAppSelector((state) => state.login.failure);
  const dispatch = useAppDispatch();
  const loginError = failure?.fields?.login?.[0];
  const passwordError = failure?.fields?.password?.[0];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    dispatch(clearFailure());
    const result = loginSchema.safeParse(Object.fromEntries(form));
    if (!result.success) {
      dispatch(submissionFailed({ fields: result.error.flatten().fieldErrors }));
      return;
    }
    startTransition(async () => {
      const response = await signIn(form);
      dispatch(submissionFailed(response));
    });
  }

  return (
    <form className="grid gap-5" onSubmit={submit} noValidate aria-busy={pending}>
      <TextField name="login" isRequired isInvalid={Boolean(loginError)} className="grid gap-2">
        <Label className="field-label">Login</Label>
        <Input className="owner-input" autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="Digite seu login" maxLength={120} />
        {loginError && <FieldError className="login-error"><span role="alert">{loginError}</span></FieldError>}
      </TextField>
      <TextField name="password" isRequired isInvalid={Boolean(passwordError)} className="grid gap-2">
        <Label className="field-label">Senha</Label>
        <div className="relative">
          <Input className="owner-input password-input" type={revealed ? "text" : "password"} autoComplete="current-password" placeholder="Digite sua senha" maxLength={256} />
          <Button
            variant="ghost"
            isIconOnly
            type="button"
            className="password-toggle"
            aria-label={revealed ? "Ocultar senha" : "Mostrar senha"}
            onPress={() => setRevealed(!revealed)}
          >
            {revealed ? <EyeOff size={18} /> : <Eye size={18} />}
          </Button>
        </div>
        {passwordError && <FieldError className="login-error"><span role="alert">{passwordError}</span></FieldError>}
      </TextField>
      {failure?.message && <p className="login-error" role="alert">{failure.message}</p>}
      <Button type="submit" isPending={pending} className="gold-button mt-1">
        {pending ? "Entrando…" : "Entrar"}
        <ArrowRight size={19} aria-hidden="true" />
      </Button>
    </form>
  );
}
