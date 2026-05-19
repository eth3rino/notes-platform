import { Component, computed, OnInit, signal } from '@angular/core';
import { Notes } from '../services/notes';
import { Note } from '../../interfaces/note.interface';
import { Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard  implements OnInit {

  notes = signal<Note[]>([]);

  categories = computed(() => {
    const allCategories = this.notes()
    .flatMap(note => note.categories?.map((nc) => nc.category.name) || []);
    return [...new Set(allCategories)];
  });

  filterArchived = signal<'active' | 'archived' | 'all'>('active');
  selectedCategory = signal<string>('');

  useremail = "john.doe@example.com"

  constructor(private notesService: Notes, private router: Router) { }

  ngOnInit() {
    // Initialize the dashboard with all notes
    this.notes.set(this.notesService.getActiveNotes());
  }


  logout() {
    this.router.navigate(['/login']);
  }

  editNote(note: Note) {

  }
  deleteNote(note: Note) {

  }
  toggleArchive(note: Note) {
    
  }
}
