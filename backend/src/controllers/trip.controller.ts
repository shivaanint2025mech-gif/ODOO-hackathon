import { Request, Response } from "express";
import { prisma } from "../config/prisma";

const parseDate = (value: unknown): Date | null => {
  if (!value) return null;
  const date = new Date(String(value));
  return Number.isNaN(date.getTime()) ? null : date;
};

export const createTrip = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const { title, description, startDate, endDate } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!title || !startDate || !endDate) {
      return res.status(400).json({
        message: "Title, startDate, and endDate are required",
      });
    }

    const parsedStart = parseDate(startDate);
    const parsedEnd = parseDate(endDate);

    if (!parsedStart || !parsedEnd) {
      return res.status(400).json({
        message: "Invalid startDate or endDate",
      });
    }

    const trip = await prisma.trip.create({
      data: {
        title,
        description,
        startDate: parsedStart,
        endDate: parsedEnd,
        userId,
      },
    });

    return res.status(201).json(trip);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create trip",
    });
  }
};

export const getTrips = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const trips = await prisma.trip.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json(trips);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load trips" });
  }
};

export const getTrip = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const tripId = Number(req.params.id);

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!tripId || Number.isNaN(tripId)) {
      return res.status(400).json({ message: "Invalid trip id" });
    }

    const trip = await prisma.trip.findFirst({
      where: { id: tripId, userId },
    });

    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    return res.status(200).json(trip);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load trip" });
  }
};

export const updateTrip = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const tripId = Number(req.params.id);
    const { title, description, startDate, endDate } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!tripId || Number.isNaN(tripId)) {
      return res.status(400).json({ message: "Invalid trip id" });
    }

    const trip = await prisma.trip.findFirst({
      where: { id: tripId, userId },
    });

    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    const data: {
      title?: string;
      description?: string | null;
      startDate?: Date;
      endDate?: Date;
    } = {};

    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (startDate !== undefined) {
      const parsed = parseDate(startDate);
      if (!parsed) {
        return res.status(400).json({ message: "Invalid startDate" });
      }
      data.startDate = parsed;
    }
    if (endDate !== undefined) {
      const parsed = parseDate(endDate);
      if (!parsed) {
        return res.status(400).json({ message: "Invalid endDate" });
      }
      data.endDate = parsed;
    }

    const updatedTrip = await prisma.trip.update({
      where: { id: tripId },
      data,
    });

    return res.status(200).json(updatedTrip);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update trip" });
  }
};

export const deleteTrip = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const tripId = Number(req.params.id);

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!tripId || Number.isNaN(tripId)) {
      return res.status(400).json({ message: "Invalid trip id" });
    }

    const trip = await prisma.trip.findFirst({
      where: { id: tripId, userId },
    });

    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    await prisma.trip.delete({ where: { id: tripId } });

    return res.status(200).json({ message: "Trip deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete trip" });
  }
};
