import { Body, Controller, Post, Patch, Param, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { SessionsService, AnalysisResult } from '../services/sessions.service';
import { FilesInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';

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
  @UseInterceptors(FilesInterceptor('images', 100, { // 同じキー 'images' で複数
    storage: memoryStorage(),              // file.buffer に入る
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB/枚 など
  }))
  analyzeVideo(
    @Param('sessionId') sessionId: string,
    @UploadedFiles() images: Express.Multer.File[],
  ): Promise<AnalysisResult> {
    return this.sessionsService.analyzeVideo(sessionId, images);
  }
}
