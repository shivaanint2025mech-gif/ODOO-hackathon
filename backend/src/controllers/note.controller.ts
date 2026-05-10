import { Request, Response } from "express";
import { prisma } from "../config/prisma";

const getAuthorizedTrip = async (tripId: number, userId: number) => {
  return await prisma.trip.findFirst({
    where: { id: tripId, userId },
  });
};

export const createNote = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const tripId = Number(req.params.tripId);
    const { title, content } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!content) {
      return res.status(400).json({ message: "Note content is required" });
    }

    if (!tripId || Number.isNaN(tripId)) {
      return res.status(400).json({ message: "Invalid trip id" });
    }

    const trip = await getAuthorizedTrip(tripId, userId);
    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    const note = await prisma.note.create({
      data: {
        tripId,
        title,
        content,
      },
    });

    return res.status(201).json(note);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create note" });
  }
};

export const getNotes = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const tripId = Number(req.params.tripId);

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!tripId || Number.isNaN(tripId)) {
      return res.status(400).json({ message: "Invalid trip id" });
    }

    const trip = await getAuthorizedTrip(tripId, userId);
    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    const notes = await prisma.note.findMany({
      where: { tripId },
      orderBy: { updatedAt: "desc" },
    });

    return res.status(200).json(notes);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load notes" });
  }
};

export const updateNote = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const noteId = Number(req.params.id);
    const { title, content } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!noteId || Number.isNaN(noteId)) {
      return res.status(400).json({ message: "Invalid note id" });
    }

    const existing = await prisma.note.findUnique({
      where: { id: noteId },
      include: { trip: true },
    });

    if (!existing || existing.trip.userId !== userId) {
      return res.status(404).json({ message: "Note not found" });
    }

    const data: { title?: string; content?: string } = {};
    if (title !== undefined) data.title = title;
    if (content !== undefined) data.content = content;

    const note = await prisma.note.update({
      where: { id: noteId },
      data,
    });

    return res.status(200).json(note);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update note" });
  }
};

export const deleteNote = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const noteId = Number(req.params.id);

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!noteId || Number.isNaN(noteId)) {
      return res.status(400).json({ message: "Invalid note id" });
    }

    const existing = await prisma.note.findUnique({
      where: { id: noteId },
      include: { trip: true },
    });

    if (!existing || existing.trip.userId !== userId) {
      return res.status(404).json({ message: "Note not found" });
    }

    await prisma.note.delete({ where: { id: noteId } });

    return res.status(200).json({ message: "Note deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete note" });
  }
};
