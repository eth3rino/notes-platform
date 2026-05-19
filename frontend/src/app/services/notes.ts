import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Notes {
  notes = [
  {
    id: 1,
    title: 'Meeting notes',
    content: 'Discuss Q2 roadmap and assign tasks to the team.',
    archived: false,
    createdAt: '2026-05-10T10:00:00.000Z',
    updatedAt: '2026-05-10T10:00:00.000Z',
    categories: [
      { category: { id: 1, name: 'work' } },
      { category: { id: 2, name: 'important' } }
    ]
  },
  {
    id: 2,
    title: 'Shopping list',
    content: 'Milk, eggs, bread, coffee, and orange juice.',
    archived: false,
    createdAt: '2026-05-11T12:00:00.000Z',
    updatedAt: '2026-05-11T12:00:00.000Z',
    categories: [
      { category: { id: 3, name: 'personal' } }
    ]
  },
  {
    id: 3,
    title: 'Old project ideas',
    content: 'Build a habit tracker app with streaks and notifications.',
    archived: true,
    createdAt: '2026-05-01T08:00:00.000Z',
    updatedAt: '2026-05-05T08:00:00.000Z',
    categories: []
  },
  {
    id: 4,
    title: 'Book recommendations',
    content: 'Clean Code, The Pragmatic Programmer, Designing Data-Intensive Applications.',
    archived: false,
    createdAt: '2026-05-12T09:00:00.000Z',
    updatedAt: '2026-05-12T09:00:00.000Z',
    categories: [
      { category: { id: 4, name: 'reading' } },
      { category: { id: 5, name: 'personal' } }
    ]
  },
  {
    id: 5,
    title: 'Workout routine',
    content: 'Monday: chest. Wednesday: back. Friday: legs. Weekend: rest.',
    archived: false,
    createdAt: '2026-05-13T07:00:00.000Z',
    updatedAt: '2026-05-13T07:00:00.000Z',
    categories: [
      { category: { id: 6, name: 'health' } }
    ]
  },
  {
    id: 6,
    title: 'Sprint planning',
    content: 'Define user stories, estimate points, assign to developers.',
    archived: true,
    createdAt: '2026-04-28T11:00:00.000Z',
    updatedAt: '2026-04-30T11:00:00.000Z',
    categories: [
      { category: { id: 1, name: 'work' } }
    ]
  },
  {
    id: 7,
    title: 'Travel ideas',
    content: 'Japan in April, Portugal in summer, Argentina in December.',
    archived: false,
    createdAt: '2026-05-14T15:00:00.000Z',
    updatedAt: '2026-05-14T15:00:00.000Z',
    categories: [
      { category: { id: 7, name: 'personal' } },
      { category: { id: 8, name: 'travel' } }
    ]
  }
];

  getAllNotes() {
    return this.notes;
  }

  getArchivedNotes() {
    return this.notes.filter(note => note.archived);
  }

  getActiveNotes() {
    return this.notes.filter(note => !note.archived);
  }

  getNoteById(id: number) {
    return this.notes.find(note => note.id === id);
  }

  addNote(note: any) {
    this.notes.push(note);
  }

  updateNote(id: number, updatedNote: any) {
    const index = this.notes.findIndex(note => note.id === id);
    if (index !== -1) {
      this.notes[index] = { ...this.notes[index], ...updatedNote };
    }
  }

  deleteNote(id: number) {
    this.notes = this.notes.filter(note => note.id !== id);
  }
}
