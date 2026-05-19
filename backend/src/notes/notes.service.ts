import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { createNoteDto } from './dto/create-note.dto';
import { updateNoteDto } from './dto/update-note.dto';
import { getNotesDto } from './dto/get-notes.dto';

@Injectable()
export class NotesService {
    constructor(private prisma: PrismaService) { }

    async getAllNotes(userId: number, query: getNotesDto) {
        const allNotes = await this.prisma.note.findMany({
            where: { 
                userId: userId,
                archived: query.archived,
                categories: query.categories ? {
                    some: {
                        category: {name: query.categories}
                    }
                } : undefined
            },
            include: {
                categories: {
                    include: { category: true }
                }
            }
        });
        return allNotes;
    }

    async getNoteById(noteId: number, userId: number) {
        const note = await this.prisma.note.findFirst({
            where: { id: noteId, userId: userId },
            include: {
                categories: {
                    include: { category: true }
                }
            }
        }
        )
        if (!note) throw new NotFoundException('Note not found');
        return note;
    }

    async createNote(note: createNoteDto, userId: number) {
        return await this.prisma.note.create({
            data: {
                title: note.title,
                content: note.content,
                categories: note.categories?.length ? {
                    create: note.categories.map(category => ({
                        category: {
                            connectOrCreate: {
                                where: { name: category.name },
                                create: { name: category.name }
                            }
                        }
                    }))
                } : undefined,
                user: {
                    connect: { id: userId }
                },
            },
            include: {
                categories: {
                    include: {
                        category: true
                    }
                }
            }
        })
    }

    async deleteNote(noteId: number, userId: number) {
        const note = await this.prisma.note.findFirst({
            where: { id: noteId, userId: userId }
        })
        if (!note) throw new NotFoundException('Note not found');
        await this.prisma.$transaction([
            this.prisma.noteCategory.deleteMany({
            where: { noteId: noteId }
            }),
            this.prisma.note.delete({
            where: { id: noteId }
            })
        ]);
    }

    async updateNote(note: updateNoteDto, noteId: number, userId: number) {
        const noteToUpdate = await this.prisma.note.findFirst({
            where: { id: noteId, userId: userId }
        })
        if (!noteToUpdate) throw new NotFoundException('Note not found');
        return await this.prisma.note.update({
            where: { id: noteId },
            data: {
                title: note.title,
                content: note.content,
                archived: note.archived,
                categories: note.categories?.length ? {
                    deleteMany: { noteId: noteId },
                    create: note.categories.map(category => ({
                        category: {
                            connectOrCreate: {
                                where: { name: category.name },
                                create: { name: category.name }
                            }
                        }
                    }))
                } : undefined

            }
        })
    }
}
