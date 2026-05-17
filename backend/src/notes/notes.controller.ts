import { Body, Controller, Delete, Get, Param, Patch, Post, Req } from '@nestjs/common';
import { NotesService } from './notes.service';
import { createNoteDto } from './dto/notes.create-note-dto';
import { updateNoteDto } from './dto/notes.update-note-dto';

@Controller('notes')
export class NotesController {
    constructor(private notesService: NotesService){}

    @Get()
    getAllNotes(){
        return this.notesService.getAllNotes()
    }

    @Get(':id')
    getNoteById(@Param('id') id: number){
        return this.notesService.getNoteById(id)
    }

    @Post()
    createNote(@Body() note: createNoteDto, @Req() req: Request){
        return this.notesService.createNote(note)
    }

    @Delete(':id')
    deleteNote(@Param('id') id: number, @Req() req: Request){
        return this.notesService.deleteNote(id)
    }

    @Patch(':id')
    updateNote(@Param('id') id: number, @Body() note: updateNoteDto, @Req() req: Request){
        return this.notesService.updateNote(id)
    }

    @Patch(':id')
    archiveNote(@Param('id') id: number, @Req() req: Request){

    }
    
    @Patch(':id')
    unarchiveNote(@Param('id') id: number, @Req() req: Request){
        
    }
}
