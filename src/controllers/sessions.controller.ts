import { Body, Controller, Post, Patch, Param } from '@nestjs/common';
import { SessionsService } from '../services/sessions.service';

@Controller('sessions')
export class SessionsController {
  constructor(private readonly sessionsService: SessionsService) { }

  // POST /sessions セッションの新規作成
  @Post()
  createSession(@Body() body: {
    serviceId: string;
    unequeKey: string;
  }): { sessionId: string } {
    return this.sessionsService.createSession(body.serviceId, body.unequeKey);
  }

  // PATCH /sessions/:id 状態の変更
  @Patch(':sessionId')
  updateSession(
    @Param('sessionId') sessionId: string,
    @Body() body: {
      status: string;
    }
  ): string {
    return this.sessionsService.updateSession(sessionId, body.status);
  }

  // POST /sessions/:id/analyze 動画の分析
  @Post(':sessionId/analyze')
  analyzeVideo(
    @Param('sessionId') sessionId: string,
  ): string {
    return this.sessionsService.analyzeVideo(sessionId);
  }
}
