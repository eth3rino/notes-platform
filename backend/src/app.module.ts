import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NotesController } from './notes/notes.controller';
import { AuthController } from './auth/auth.controller';
import { NotesService } from './notes/notes.service';

@Module({
  imports: [],
  controllers: [AppController, NotesController, AuthController],
  providers: [AppService, NotesService],
})
export class AppModule {}
