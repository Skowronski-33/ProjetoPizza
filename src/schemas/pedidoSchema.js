import { z } from 'zod'

export const pedidoSchema = z.object({
  sabor: z.string().min(1, 'Escolha um sabor de pizza'),
  massa: z.string().min(1, 'Escolha o tipo de massa'),
  opcionalSelecionado: z.string().optional(),
  nome: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  agendar: z.boolean().optional(),
  dataAgendada: z.union([z.string(), z.date()]).optional().nullable(),
  horaAgendada: z.string().optional().nullable(),
  modoEntrega: z.enum(['retirada', 'delivery'], { required_error: 'Escolha uma opção de entrega' }),
  endereco: z.object({
    rua: z.string().optional(),
    numero: z.string().optional(),
    complemento: z.string().optional(),
    bairro: z.string().optional()
  }).optional()
}).superRefine((data, ctx) => {
  if (data.modoEntrega === 'delivery') {
    if (!data.endereco?.rua) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Obrigatório", path: ["endereco", "rua"] });
    }
    if (!data.endereco?.numero) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Obrigatório", path: ["endereco", "numero"] });
    }
    if (!data.endereco?.bairro) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Obrigatório", path: ["endereco", "bairro"] });
    }
  }

  if (data.agendar) {
    if (!data.dataAgendada) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Escolha uma data", path: ["dataAgendada"] });
    }
    if (!data.horaAgendada) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Escolha um horário", path: ["horaAgendada"] });
    } else {
      if (data.horaAgendada < "20:00" || data.horaAgendada > "22:30") {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Apenas entre 20:00 e 22:30", path: ["horaAgendada"] });
      }
    }
  }
})
