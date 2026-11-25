import { useMutation } from "@tanstack/react-query";
import { api, type LeadInput, type LeadResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { trackEvent } from "@/lib/site";

async function createLead(input: LeadInput): Promise<LeadResponse> {
  const validated = api.leads.create.input.parse(input);
  const response = await fetch(api.leads.create.path, {
    method: api.leads.create.method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(validated),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Não foi possível enviar seus dados.");
  }

  return api.leads.create.responses[201].parse(await response.json());
}

export function useCreateLead() {
  const { toast } = useToast();
  return useMutation({
    mutationFn: createLead,
    onSuccess: (_data, submittedLead) => {
      trackEvent("lead_submit", {
        treatment: submittedLead.treatment,
        urgency: submittedLead.urgency,
        origin_section: submittedLead.origin_section,
      });
      toast({
        title: "Solicitação enviada",
        description: "A equipe da Nuráli vai entrar em contato em breve.",
      });
    },
    onError: (error: Error) =>
      toast({
        title: "Não foi possível enviar",
        description: error.message,
        variant: "destructive",
      }),
  });
}
