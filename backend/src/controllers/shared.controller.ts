import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export const getSharedItinerary = async (
  req: Request,
  res: Response
) => {
  try {
    const rawSlug = req.params.slug;
    const slug = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug;

    const shared = await prisma.sharedItinerary.findUnique({
      where: { slug },
      include: { trip: true },
    });

    if (!shared || !shared.published) {
      return res.status(404).json({ message: "Shared itinerary not found" });
    }

    return res.status(200).json(shared);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load shared itinerary" });
  }
};

export const getUserSharedItineraries = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const items = await prisma.sharedItinerary.findMany({
      where: { trip: { userId } },
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json(items);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load shared itineraries" });
  }
};

export const createSharedItinerary = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const tripId = Number(req.params.tripId);
    const { title, description, slug, published } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!title || !slug) {
      return res.status(400).json({ message: "Title and slug are required" });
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

    const shared = await prisma.sharedItinerary.create({
      data: {
        tripId,
        title,
        description,
        slug,
        published: Boolean(published),
      },
    });

    return res.status(201).json(shared);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create shared itinerary" });
  }
};

export const updateSharedItinerary = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const id = Number(req.params.id);
    const { title, description, slug, published } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!id || Number.isNaN(id)) {
      return res.status(400).json({ message: "Invalid shared itinerary id" });
    }

    const existing = await prisma.sharedItinerary.findUnique({
      where: { id },
      include: { trip: true },
    });

    if (!existing || existing.trip.userId !== userId) {
      return res.status(404).json({ message: "Shared itinerary not found" });
    }

    const data: {
      title?: string;
      description?: string | null;
      slug?: string;
      published?: boolean;
    } = {};

    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (slug !== undefined) data.slug = slug;
    if (published !== undefined) data.published = Boolean(published);

    const shared = await prisma.sharedItinerary.update({
      where: { id },
      data,
    });

    return res.status(200).json(shared);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update shared itinerary" });
  }
};

export const deleteSharedItinerary = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const id = Number(req.params.id);

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!id || Number.isNaN(id)) {
      return res.status(400).json({ message: "Invalid shared itinerary id" });
    }

    const existing = await prisma.sharedItinerary.findUnique({
      where: { id },
      include: { trip: true },
    });

    if (!existing || existing.trip.userId !== userId) {
      return res.status(404).json({ message: "Shared itinerary not found" });
    }

    await prisma.sharedItinerary.delete({ where: { id } });

    return res.status(200).json({ message: "Shared itinerary deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete shared itinerary" });
  }
};
