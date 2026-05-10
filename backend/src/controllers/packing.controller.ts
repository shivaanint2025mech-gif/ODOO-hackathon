import { Request, Response } from "express";
import { prisma } from "../config/prisma";

const getAuthorizedTrip = async (tripId: number, userId: number) => {
  return await prisma.trip.findFirst({
    where: { id: tripId, userId },
  });
};

export const createPackingItem = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const tripId = Number(req.params.tripId);
    const { name, quantity, category } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!name) {
      return res.status(400).json({ message: "Packing item name is required" });
    }

    if (!tripId || Number.isNaN(tripId)) {
      return res.status(400).json({ message: "Invalid trip id" });
    }

    const trip = await getAuthorizedTrip(tripId, userId);
    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    const packingItem = await prisma.packingItem.create({
      data: {
        tripId,
        name,
        quantity: Number(quantity) || 1,
        category,
      },
    });

    return res.status(201).json(packingItem);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create packing item" });
  }
};

export const getPackingItems = async (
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

    const items = await prisma.packingItem.findMany({
      where: { tripId },
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json(items);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load packing items" });
  }
};

export const updatePackingItem = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const itemId = Number(req.params.id);
    const { name, quantity, category, packed } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!itemId || Number.isNaN(itemId)) {
      return res.status(400).json({ message: "Invalid item id" });
    }

    const existing = await prisma.packingItem.findUnique({
      where: { id: itemId },
      include: { trip: true },
    });

    if (!existing || existing.trip.userId !== userId) {
      return res.status(404).json({ message: "Packing item not found" });
    }

    const data: {
      name?: string;
      quantity?: number;
      category?: string | null;
      packed?: boolean;
    } = {};

    if (name !== undefined) data.name = name;
    if (quantity !== undefined) data.quantity = Number(quantity);
    if (category !== undefined) data.category = category;
    if (packed !== undefined) data.packed = Boolean(packed);

    const item = await prisma.packingItem.update({
      where: { id: itemId },
      data,
    });

    return res.status(200).json(item);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update packing item" });
  }
};

export const deletePackingItem = async (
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
      return res.status(400).json({ message: "Invalid item id" });
    }

    const existing = await prisma.packingItem.findUnique({
      where: { id: itemId },
      include: { trip: true },
    });

    if (!existing || existing.trip.userId !== userId) {
      return res.status(404).json({ message: "Packing item not found" });
    }

    await prisma.packingItem.delete({ where: { id: itemId } });

    return res.status(200).json({ message: "Packing item deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete packing item" });
  }
};
