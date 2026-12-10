import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { Roles } from '../../common';
import {
  CreateWhatsAppQuickReplyDto,
  SendWhatsAppMessageDto,
  UpdateWhatsAppHandoffDto,
  UpdateWhatsAppQuickReplyDto,
} from './dto/whatsapp.dto';
import { WhatsAppService } from './whatsapp.service';

import type {
  WhatsAppConfigStatus,
  WhatsAppConversationItem,
  WhatsAppMessageItem,
  WhatsAppQuickReply,
} from '@sandravela/contracts';

@ApiTags('Admin - WhatsApp')
@ApiBearerAuth()
@Roles('ADMIN', 'EDITOR')
@Controller('admin/whatsapp')
export class WhatsAppAdminController {
  public constructor(private readonly service: WhatsAppService) {}

  @Get('config-status')
  @ApiOperation({ summary: 'Estado de conexión WhatsApp Cloud API y Bot IA' })
  public getConfigStatus(): WhatsAppConfigStatus {
    return this.service.getConfigStatus();
  }

  @Get('quick-replies')
  @ApiOperation({ summary: 'Listar respuestas rápidas de WhatsApp' })
  public async listQuickReplies(): Promise<WhatsAppQuickReply[]> {
    return this.service.listQuickReplies();
  }

  @Post('quick-replies')
  @ApiOperation({ summary: 'Crear respuesta rápida de WhatsApp' })
  public async createQuickReply(
    @Body() dto: CreateWhatsAppQuickReplyDto,
  ): Promise<WhatsAppQuickReply> {
    return this.service.createQuickReply(dto);
  }

  @Patch('quick-replies/:id')
  @ApiOperation({ summary: 'Actualizar respuesta rápida de WhatsApp' })
  public async updateQuickReply(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateWhatsAppQuickReplyDto,
  ): Promise<WhatsAppQuickReply> {
    return this.service.updateQuickReply(id, dto);
  }

  @Delete('quick-replies/:id')
  @ApiOperation({ summary: 'Eliminar respuesta rápida de WhatsApp' })
  public async deleteQuickReply(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<{ deleted: true }> {
    return this.service.deleteQuickReply(id);
  }

  @Post('send')
  @ApiOperation({ summary: 'Enviar mensaje o respuesta rápida por WhatsApp' })
  public async sendMessage(
    @Body() dto: SendWhatsAppMessageDto,
  ): Promise<{ message: WhatsAppMessageItem; deliveryMode: 'cloud_api' | 'dry_run' }> {
    return this.service.sendMessage(dto);
  }

  @Get('conversations')
  @ApiOperation({ summary: 'Listar conversaciones recientes de WhatsApp' })
  public async listConversations(): Promise<WhatsAppConversationItem[]> {
    return this.service.listConversations();
  }

  @Get('conversations/:id/messages')
  @ApiOperation({ summary: 'Historial de mensajes de una conversación' })
  public async listMessages(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<WhatsAppMessageItem[]> {
    return this.service.listMessages(id);
  }

  @Patch('conversations/:id/handoff')
  @ApiOperation({ summary: 'Activar o pausar el bot IA en una conversación' })
  public async updateHandoff(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateWhatsAppHandoffDto,
  ): Promise<WhatsAppConversationItem> {
    return this.service.updateHandoff(id, dto);
  }
}
