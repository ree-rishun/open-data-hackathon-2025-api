import { Module } from '@nestjs/common'
import { SessionsModule } from './modules/sessions.module'

@Module({ imports: [SessionsModule] })
export class AppModule { }