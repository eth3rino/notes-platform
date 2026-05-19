import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { NotesService } from '../services/notes';
import { Note } from '../../interfaces/note.interface';
import { Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{

  private notesService = inject(NotesService)
  private authService = inject(AuthService)

  notes = signal<Note[]>([]);
  filteredNotes = computed(() => {
    return this.notes().filter(note => {
      const matchesArchived =
        this.filterArchived() === 'all' ? true :
        this.filterArchived() === 'archived' ? note.archived : !note.archived;

      const matchesCategory = 
        this.selectedCategory() === '' ||
        note.categories?.some(nc => nc.category.name === this.selectedCategory())
      return matchesArchived && matchesCategory
    })
  })

  categories = computed(() => {
    const allCategories = this.notes()
    .flatMap(note => note.categories?.map((nc) => nc.category.name) || []);
    return [...new Set(allCategories)];
  });

  filterArchived = signal<'active' | 'archived' | 'all'>('active');
  selectedCategory = signal<string>('');

  user = this.authService.getEmail()

  constructor(private router: Router, private auth: AuthService) { }

  ngOnInit(): void {
    this.notesService.getAllNotes().subscribe({
      next: (notes) => this.notes.set(notes),
      error: (err) => console.error('Failed to load notes', err)
    });
  }


  logout() {
    this.auth.logout()
    this.router.navigate(['login'])
  }

  deleteNote(note: Note) {
    this.notesService.deleteNote(note.id).subscribe({
      next: () => this.notes.update(notes => notes.filter(n => n.id !== note.id)),
      error: (err) => console.error('Failed to delete note', err)
    });
  }
  toggleArchive(note: Note) {
    this.notesService.updateNote(note.id, { archived: !note.archived }).subscribe({
      next: () => this.notes.update(notes => 
        notes.map(n => n.id === note.id ? { ...n, archived: !n.archived } : n)
      ),
      error: (err) => console.error('Failed to toggle archive', err)
    });
  }
  openNote(noteId: number) {
    this.router.navigate([`/dashboard/note/${noteId}`])
  }
  createNote() {
    this.router.navigate(['/dashboard/note/new'])
  }
}
