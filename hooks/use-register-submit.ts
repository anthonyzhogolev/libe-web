import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";

import { useRouter } from "@/i18n/navigation";
import { extractApiErrorMessage } from "@/lib/api/error";
import type { RegisterDto } from "@/lib/api/types";

interface UseRegisterSubmitResult {
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  pending: boolean;
  error: string | null;
}

export function useRegisterSubmit(): UseRegisterSubmitResult {
  const tErrors = useTranslations("auth.errors");
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    setError(null);
    setPending(true);

    const formData = new FormData(event.currentTarget);
    const body: RegisterDto = {
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      password: String(formData.get("password")),
    };

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const data: unknown = await response.json().catch(() => null);
        setError(extractApiErrorMessage(data) ?? tErrors("generic"));
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError(tErrors("generic"));
    } finally {
      setPending(false);
    }
  }

  return { handleSubmit, pending, error };
}
