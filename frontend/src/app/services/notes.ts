import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Note } from '../../interfaces/note.interface';

@Injectable({
  providedIn: 'root',
})
export class NotesService {
  private apiUrl = environment.apiUrl

  constructor(private http: HttpClient) {}

  getAllNotes() {
    return this.http.get<Note[]>(`${this.apiUrl}/notes`)
  }

  getNoteById(id: number) {
    return this.http.get<Note>(`${this.apiUrl}/notes/${id}`)
  }

  addNote(note: any) {
    return this.http.post<Note>(`${this.apiUrl}/notes`, note)
  }

  updateNote(id: number, updatedNote: any) {
    return this.http.patch<Note>(`${this.apiUrl}/notes/${id}`, updatedNote)
  }

  deleteNote(id: number) {
    return this.http.delete(`${this.apiUrl}/notes/${id}`)
  }
}
