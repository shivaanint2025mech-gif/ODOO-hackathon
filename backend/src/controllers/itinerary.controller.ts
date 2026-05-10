import { Request, Response } from "express";
import { prisma } from "../config/prisma";

const getAuthorizedTrip = async (tripId: number, userId: number) => {
  return await prisma.trip.findFirst({
    where: { id: tripId, userId },
  });
};

export const createItineraryItem = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const tripId = Number(req.params.tripId);
    const { title, description, day, startTime, endTime, location } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!title || day === undefined) {
      return res.status(400).json({ message: "Title and day are required" });
    }

    if (!tripId || Number.isNaN(tripId)) {
      return res.status(400).json({ message: "Invalid trip id" });
    }

    const trip = await getAuthorizedTrip(tripId, userId);
    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    const itineraryItem = await prisma.itineraryItem.create({
      data: {
        tripId,
        title,
        description,
        day: Number(day),
        startTime,
        endTime,
        location,
      },
    });

    return res.status(201).json(itineraryItem);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create itinerary item" });
  }
};

export const getItineraryItems = async (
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

    const items = await prisma.itineraryItem.findMany({
      where: { tripId },
      orderBy: { day: "asc" },
    });

    return res.status(200).json(items);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load itinerary items" });
  }
};

export const updateItineraryItem = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const itemId = Number(req.params.id);
    const { title, description, day, startTime, endTime, location } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!itemId || Number.isNaN(itemId)) {
      return res.status(400).json({ message: "Invalid itinerary item id" });
    }

    const existing = await prisma.itineraryItem.findUnique({
      where: { id: itemId },
      include: { trip: true },
    });

    if (!existing || existing.trip.userId !== userId) {
      return res.status(404).json({ message: "Itinerary item not found" });
    }

    const data: {
      title?: string;
      description?: string | null;
      day?: number;
      startTime?: string | null;
      endTime?: string | null;
      location?: string | null;
    } = {};

    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (day !== undefined) data.day = Number(day);
    if (startTime !== undefined) data.startTime = startTime;
    if (endTime !== undefined) data.endTime = endTime;
    if (location !== undefined) data.location = location;

    const item = await prisma.itineraryItem.update({
      where: { id: itemId },
      data,
    });

    return res.status(200).json(item);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update itinerary item" });
  }
};

export const deleteItineraryItem = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const itemId = Number(req.params.id);

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!itemId || Number.isNaN(itemId)) {
      return res.status(400).json({ message: "Invalid itinerary item id" });
    }

    const existing = await prisma.itineraryItem.findUnique({
      where: { id: itemId },
      include: { trip: true },
    });

    if (!existing || existing.trip.userId !== userId) {
      return res.status(404).json({ message: "Itinerary item not found" });
    }

    await prisma.itineraryItem.delete({ where: { id: itemId } });

    return res.status(200).json({ message: "Itinerary item deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete itinerary item" });
  }
};
