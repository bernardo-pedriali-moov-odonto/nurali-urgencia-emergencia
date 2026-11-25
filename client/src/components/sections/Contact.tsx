import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api, type LeadInput } from "@shared/routes";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateLead } from "@/hooks/use-leads";
import { whatsappUrl } from "@/lib/site";

export function Contact() {
  const mutation = useCreateLead();

  const form = useForm<LeadInput>({
    resolver: zodResolver(api.leads.create.input),
    defaultValues: {
      name: "",
      whatsapp: "",
      treatment: "",
      urgency: "routine",
      origin_section: "contact",
    },
  });

  function onSubmit(data: LeadInput) {
    mutation.mutate(data, {
      onSuccess: () => form.reset(),
    });
  }

  return (
    <section id="contact" data-nav-theme="light" className="relative border-t border-[#1C1A18]/10 bg-white py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <FadeIn>
               <span className="editorial-label mb-4 block">
                AVALIAÇÃO E URGÊNCIA
              </span>
               <h2 className="section-title text-[#3f3730] mb-8">
                 Conte o que você <span className="display-serif italic text-[#BFA05E]">precisa.</span>
              </h2>
               <p className="text-[#3f3730]/75 text-lg leading-relaxed max-w-lg">
                 Fale com a equipe pelo WhatsApp ou envie seus dados pelo formulário. A solicitação será encaminhada para que possamos orientar o próximo passo.
              </p>
              <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-full bg-[#1C1A18] px-7 py-4 text-[10px] font-semibold uppercase tracking-[.16em] text-[#F9F8F6] transition hover:bg-[#9E7F3E]">Conversar no WhatsApp</a>
            </FadeIn>
          </div>

          {/* Contact Card */}
           <div className="rounded-[28px] border border-[#E6E0D5] bg-white p-8 shadow-[0_20px_60px_rgba(63,55,48,0.1)] md:p-12">
            <FadeIn delay={0.2}>
              <div className="mb-10 text-center">
                  <h3 className="mb-2 text-3xl font-medium text-[#22201D]">Solicite um contato</h3>
                  <p className="text-sm text-[#5E584F]">A equipe retorna pelo WhatsApp informado.</p>
              </div>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                           <FormLabel className="text-[10px] uppercase tracking-[0.16em] text-[#22201D]">Nome</FormLabel>
                        <FormControl>
                            <Input autoComplete="name" placeholder="Seu nome" {...field} className="rounded-none border-x-0 border-b border-t-0 border-[#1C1A18]/20 bg-transparent px-0 transition-colors focus-visible:border-[#BFA05E] focus-visible:ring-0" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="whatsapp"
                      render={({ field }) => (
                        <FormItem>
                           <FormLabel className="text-[10px] uppercase tracking-[0.16em] text-[#22201D]">WhatsApp</FormLabel>
                          <FormControl>
                            <Input autoComplete="tel" inputMode="tel" placeholder="(00) 00000-0000" {...field} className="rounded-none border-x-0 border-b border-t-0 border-[#1C1A18]/20 bg-transparent px-0 transition-colors focus-visible:border-[#BFA05E] focus-visible:ring-0" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="treatment"
                      render={({ field }) => (
                        <FormItem>
                           <FormLabel className="text-[10px] uppercase tracking-[0.16em] text-[#22201D]">Tratamento</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                             <SelectTrigger className="rounded-none border-x-0 border-b border-t-0 border-[#1C1A18]/20 bg-transparent px-0 transition-colors focus:border-[#BFA05E] focus:ring-0">
                                <SelectValue placeholder="Selecione..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                           <SelectItem value="urgencia">Urgência odontológica</SelectItem>
                           <SelectItem value="avaliacao">Avaliação geral</SelectItem>
                           <SelectItem value="facetas">Facetas e estética do sorriso</SelectItem>
                           <SelectItem value="clareamento">Clareamento dental</SelectItem>
                           <SelectItem value="harmonizacao">Harmonização orofacial</SelectItem>
                           <SelectItem value="implantes">Implantes dentários</SelectItem>
                           <SelectItem value="protese">Próteses</SelectItem>
                           <SelectItem value="outro">Outro tratamento</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="urgency"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] uppercase tracking-[0.16em] text-[#22201D]">É uma urgência?</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="rounded-none border-x-0 border-b border-t-0 border-[#1C1A18]/20 bg-transparent px-0 transition-colors focus:border-[#BFA05E] focus:ring-0">
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="routine">Não, posso agendar</SelectItem>
                            <SelectItem value="urgent">Sim, preciso de orientação</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                   <Button
                     type="submit"
                     className="w-full rounded-full bg-[#BFA05E] py-7 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1C1A18] shadow-lg transition-all hover:bg-[#9E7F3E] hover:text-white"
                    disabled={mutation.isPending}
                  >
                     {mutation.isPending ? "Enviando..." : "Solicitar contato →"}
                  </Button>
                </form>
              </Form>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
