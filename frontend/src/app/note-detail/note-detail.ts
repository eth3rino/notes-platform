import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotesService } from '../services/notes';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { Note } from '../../interfaces/note.interface';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-note-detail',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './note-detail.html',
  styleUrl: './note-detail.css',
})
export class NoteDetail implements OnInit {
  private notesService = inject(NotesService)
  private route = inject(ActivatedRoute)
  private fb = inject(FormBuilder);
  
  constructor(private router: Router) {}




  isNewNote = signal<boolean>(false);
  note = signal<Note>({
    id: 0,
    title: '',
    content: '',
    archived: false,
    createdAt: '',
    updatedAt: '',
    categories: []
  })

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id === 'new') {
        this.isNewNote.set(true);
        this.isEditing.set(true);
        this.noteForm.reset();
        this.editingCategories.set([]);
        return;
      }
      this.isNewNote.set(false);
      this.isEditing.set(false);
      this.notesService.getNoteById(Number(id)).subscribe({
        next: (note) => this.note.set(note),
        error: (err) => console.error('Failed to load note', err),
      });
    });
  }

  goBack() {
    this.router.navigate(['/dashboard'])
  }

  toggleArchive() {
    const n = this.note();
    if (!n) return;
    this.notesService.updateNote(n.id, { archived: !n.archived }).subscribe({
      next: () => this.note.update(note => note ? { ...note, archived: !note.archived } : note),
      error: (err) => console.error('Failed to toggle archive', err)
    });
  }

  deleteNote() {
    const n = this.note();
    this.notesService.deleteNote(n.id).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => console.error('Failed to delete note', err)
    });
  }

  noteForm = this.fb.group({
    title: ['', Validators.required],
    content: ['', Validators.required]
  })

  editingCategories = signal<string[]>([]);
  newCategory = signal<string>('');

  isEditing = signal<boolean>(false)

  startEdit() {
  this.noteForm.setValue({
    title: this.note().title,
    content: this.note().content,
  });
  this.editingCategories.set(
    this.note().categories?.map(nc => nc.category.name) ?? []
  );
  this.isEditing.set(true);
}

  addCategory() {
    const name = this.newCategory().trim();
    if (!name || this.editingCategories().includes(name)) return;
    this.editingCategories.update(cats => [...cats, name]);
    this.newCategory.set('');
  }

  removeCategory(name: string) {
    this.editingCategories.update(cats => cats.filter(c => c !== name));
  }

  saveNote() {
    if (this.noteForm.invalid) return;
    const { title, content } = this.noteForm.value;
    const categories = this.editingCategories().map(name => ({ name }));

    if (this.isNewNote()) {
      this.notesService.addNote({ title: title!, content: content!, categories }).subscribe({
        next: (created) => this.router.navigate(['/dashboard/note', created.id]),
        error: (err) => console.error('Failed to create note', err),
      });
    } else {
      this.notesService.updateNote(this.note().id, { title, content, categories }).subscribe({
        next: (updated: any) => {
          this.note.update(n => ({
            ...n,
            title: title!,
            content: content!,
            categories: updated.categories,
          }));
          this.isEditing.set(false);
        },
        error: (err) => console.error('Failed to update note', err),
      });
    }
  }
}
