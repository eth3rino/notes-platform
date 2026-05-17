import { Injectable } from '@nestjs/common';

@Injectable()
export class NotesService {

    getAllNotes(){
        // TODO
        // Get all notes from db
    }

    getNoteById(id:number){
        // TODO 
        // Get note by id from db
    }

    createNote(note){
        // TODO
        // Validate note structure

        // Create valid note for db

        // Send note to db
    }   

    deleteNote(id: number){
        // TODO
        // Delete note by id from db
    }

    updateNote(id:number){
        // TODO
        // Validate updated note structure
        
        // Create valid note for db

        // Send updated note to db
    }


    validateNoteDto(note) {
        // TODO     don't know yet..
    }
}
