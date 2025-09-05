"use client";

import { Loader, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    try {
      setIsLoading(true);

      event.preventDefault();

      await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      toast.success("Sucesso!", {
        description:
          "Você foi adicionado à nossa lista de espera. Entraremos em contato em breve!",
      });

      setEmail("");
    } catch {
      toast.error("Erro", {
        description:
          "Ocorreu um erro ao tentar adicionar você à lista de espera. Por favor, tente novamente.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      className="mx-auto mt-8 flex max-w-2xl flex-col gap-4 md:flex-row"
      onSubmit={handleSubmit}
    >
      <Input
        className="w-full"
        disabled={isLoading}
        id="email"
        onChange={(e) => setEmail(e.target.value)}
        placeholder="seu-melhor-email@exemplo.com"
        required
        type="email"
        value={email}
      />
      <Button
        className="w-full cursor-pointer md:w-max"
        disabled={isLoading}
        type="submit"
      >
        {isLoading && <Loader className="size-4 animate-spin" />}
        {!isLoading && <Send className="size-4" />}
        Entrar na Lista de Espera
      </Button>
    </form>
  );
}
