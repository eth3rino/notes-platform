import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, Req } from '@nestjs/common';
import { NotesService } from './notes.service';
import { createNoteDto } from './dto/create-note.dto';
import { updateNoteDto } from './dto/update-note.dto';
import { getNotesDto } from './dto/get-notes.dto';

@Controller('notes')
export class NotesController {
    constructor(private notesService: NotesService){}

    @Get()
    getAllNotes(@Req() req: any, @Query() query: getNotesDto){
        const userId: number = req['user'].userId;
        return this.notesService.getAllNotes(userId, query)
    }

    @Get(':id')
    getNoteById(@Param('id', ParseIntPipe) id: number, @Req() req: any){
        const userId: number = req['user'].userId;
        return this.notesService.getNoteById(id, userId)
    }

    @Post()
    createNote(@Body() note: createNoteDto, @Req() req: any){
        const userId: number = req['user'].userId;
        return this.notesService.createNote(note, userId)
    }

    @Delete(':id')
    deleteNote(@Param('id', ParseIntPipe) id: number, @Req() req: any){
        const userId: number = req['user'].userId;
        return this.notesService.deleteNote(id, userId)
    }

    @Patch(':id')
    updateNote(@Param('id', ParseIntPipe) id: number, @Body() note: updateNoteDto, @Req() req: any){
        const userId: number = req['user'].userId;
        return this.notesService.updateNote(note, id, userId)
    }
}
