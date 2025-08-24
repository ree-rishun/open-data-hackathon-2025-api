import { Injectable } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const toBase64 = (buf: Buffer) => {
  return buf.toString('base64');
}

export type AnalysisResult = {
  position: '車道' | '自転車レーン' | '歩道' | 'その他' | '不明'
  reverse: boolean
  reason:
  | '路上駐車'
  | '追い越し'
  | '道路異常'
  | '障害物や人物の回避'
  | 'カーブ'
  | '曲がる'
  | 'その他'
  | '不明'
}
@Injectable()
export class SessionsService {
  private genAI: GoogleGenerativeAI;
  constructor() {
    this.genAI = new GoogleGenerativeAI("AIzaSyDeedVXGn2POrQP97L69xoN7R-7lbmUryo");
  }

  createSession(serviceId: string, unequeKey: string): { sessionId: string } {

    // TODO: serviceIdの照会


    // TODO: unequeKeyの一意姓の担保


    // TODO: DBへ追加
    const sessionId = 'test'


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

  async analyzeVideo(sessionId: string, images: Express.Multer.File[]): Promise<AnalysisResult> {
    const model = this.genAI.getGenerativeModel({
      model: 'gemini-1.5-pro',
    });

    const prompt = `
以下のJSONスキーマで返答してください。説明文は不要です。

Schema:
{
  "position": "車道|自転車レーン|歩道|その他|不明",
  "reverse": true | false,
  "reason": "路上駐車|追い越し|道路異常|障害物や人物の回避|カーブ|曲がる|その他|不明"
}

判定基準:
- position: 画像から走行している場所を1つ選ぶ
- reverse: 逆走している場合 true
- reason: 車体が傾いた理由を1つ選ぶ
`;

    const parts = [
      { text: prompt },
      ...images.map(f => ({
        inlineData: { mimeType: f.mimetype, data: toBase64(f.buffer) },
      })),
    ];

    const result = await model.generateContent({
      contents: [{ role: 'user', parts }],
      generationConfig: { responseMimeType: 'application/json' },
    });

    // JSONのまま返す
    return JSON.parse(result.response.text());
  }
}
