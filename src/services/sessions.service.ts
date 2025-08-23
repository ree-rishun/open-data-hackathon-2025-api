import { Injectable } from '@nestjs/common';

@Injectable()
export class SessionsService {
  createSession(serviceId: string, unequeKey: string): { sessionId: string } {

    // TODO: serviceIdの照会


    // TODO: unequeKeyの一意姓の担保


    // TODO: DBへ追加
    const sessionId = ''


    // sessionIdの返却
    return {
      sessionId: sessionId,
    };
  }

  updateSession(sessionId: string, status: string): string {

    // TODO: sessionIdの照会


    // TODO: statusチェック


    // TODO: status変更


    // 成功
    return 'hello';
  }

  analyzeVideo(sessionId: string): string {

    // TODO: sessionIdの照会


    // TODO: statusチェック


    // TODO: 判定の実施


    // TODO: 結果をDBへ保存


    // 結果の返却
    return 'hello';
  }
}
