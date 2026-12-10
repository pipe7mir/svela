import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { renderQuickReplyTemplate } from './whatsapp.mapper';
import { PrismaService } from '../../prisma';

import type { EnvConfig } from '../../config';

const AI_TIMEOUT_MS = 8000;
const MAX_REPLY_CHARS = 900;

@Injectable()
export class WhatsAppAiService {
  private readonly logger = new Logger(WhatsAppAiService.name);

  public constructor(
    private readonly config: ConfigService<EnvConfig, true>,
    private readonly prisma: PrismaService,
  ) {}

  public isBotEnabled(): boolean {
    return this.config.get('WHATSAPP_AI_ENABLED', { infer: true });
  }

  public isExternalLlmConfigured(): boolean {
    const url = this.config.get('AI_BOT_API_URL', { infer: true });
    const key = this.config.get('AI_BOT_API_KEY', { infer: true });
    return Boolean(url && key);
  }

  public async generateReply(incomingText: string, contactName?: string): Promise<string> {
    const trimmed = incomingText.trim();
    const shortcutReply = await this.matchQuickReplyShortcut(trimmed, contactName);
    if (shortcutReply) {
      return shortcutReply;
    }
    const contextSummary = await this.buildCatalogContext();
    const aiReply = await this.callExternalLlm(trimmed, contextSummary, contactName);
    return aiReply ?? this.codeAssistedReply(trimmed, contextSummary, contactName);
  }

  private async matchQuickReplyShortcut(text: string, contactName?: string): Promise<string | null> {
    if (!text.startsWith('/')) {
      return null;
    }
    const token = text.split(/\s+/)[0]?.toLowerCase() ?? '';
    const found = await this.prisma.whatsAppQuickReply.findFirst({
      where: { shortcut: token, isActive: true, deletedAt: null },
    });
    return found ? renderQuickReplyTemplate(found.content, { nombre: contactName ?? 'hola' }) : null;
  }

  private async buildCatalogContext(): Promise<string> {
    const [services, settings] = await Promise.all([
      this.prisma.service.findMany({ where: { isActive: true, deletedAt: null }, orderBy: { order: 'asc' }, take: 6 }),
      this.prisma.settings.findFirst({ where: { deletedAt: null } }),
    ]);
    const lines = services.map((s) => {
      const deposit = Math.ceil(s.priceAmount * 0.5);
      return `- ${s.title} (${String(s.durationMinutes)} min): $${s.priceAmount.toLocaleString('es-CO')} ${s.priceCurrency} (anticipo 50%: $${deposit.toLocaleString('es-CO')})`;
    });
    return `Servicios:\n${lines.join('\n')}\nHorario: ${settings?.schedule ?? 'Lunes a viernes con cita previa'}\nUbicación/Modalidad: ${settings?.city ?? 'Atención presencial y online'}`;
  }

  private async callExternalLlm(
    userMessage: string,
    context: string,
    contactName?: string,
  ): Promise<string | null> {
    const url = this.config.get('AI_BOT_API_URL', { infer: true });
    const key = this.config.get('AI_BOT_API_KEY', { infer: true });
    if (!url || !key) {
      return null;
    }
    const prefix = contactName ? `[${contactName}] ` : '';
    try {
      return await this.requestCompletion({ url, key, prompt: `${prefix}${userMessage}`, context });
    } catch (err) {
      this.logger.warn(`External AI fallback triggered: ${err instanceof Error ? err.message : 'unknown'}`);
      return null;
    }
  }

  private async requestCompletion(input: {
    url: string;
    key: string;
    prompt: string;
    context: string;
  }): Promise<string | null> {
    const model = this.config.get('AI_BOT_MODEL', { infer: true });
    const systemPrompt = `Eres el asistente virtual de la psicóloga clínica Sandra Vela. Responde en español breve y cálido (máx 4 líneas). Nunca diagnostiques. Para confirmar cita se requiere anticipo del 50% por Wompi o PayPal.\n${input.context}`;
    const res = await fetch(input.url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${input.key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 240,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: input.prompt },
        ],
      }),
      signal: AbortSignal.timeout(AI_TIMEOUT_MS),
    });
    if (!res.ok) {
      return null;
    }
    const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const text = data.choices?.[0]?.message?.content?.trim();
    return text ? text.slice(0, MAX_REPLY_CHARS) : null;
  }

  private codeAssistedReply(text: string, context: string, contactName?: string): string {
    const lower = text.toLowerCase();
    const greeting = contactName ? `Hola ${contactName}, ` : 'Hola, ';
    const webUrl = this.config.get('WEB_URL', { infer: true });
    if (/(precio|costo|valor|tarifa|cu[aá]nto)/.test(lower)) {
      return `${greeting}con gusto te comparto nuestros servicios:\n${context}\n\nPara confirmar tu cita se realiza un anticipo del 50% por Wompi o PayPal.`;
    }
    if (/(cita|agendar|reserva|horario|disponib)/.test(lower)) {
      return `${greeting}puedes elegir tu horario en ${webUrl}/agenda. Para confirmar la reserva se solicita un anticipo del 50% (Wompi o PayPal).`;
    }
    if (/(pago|anticipo|wompi|paypal|transfer)/.test(lower)) {
      return `${greeting}aceptamos Wompi (PSE, Nequi, tarjetas) y PayPal. La reserva se confirma automáticamente al completar el anticipo del 50%.`;
    }
    return `${greeting}soy el asistente de Sandra Vela (Psicóloga Clínica). Puedo ayudarte con tarifas, horarios, anticipo del 50% o agendar tu sesión en ${webUrl}/agenda.`;
  }
}
