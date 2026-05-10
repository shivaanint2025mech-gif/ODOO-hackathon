import { Request, Response } from "express";
import { prisma } from "../config/prisma";

const getAuthorizedTrip = async (tripId: number, userId: number) => {
  return await prisma.trip.findFirst({
    where: { id: tripId, userId },
  });
};

export const createBudgetItem = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const tripId = Number(req.params.tripId);
    const { category, estimated, actual } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!category || estimated === undefined || actual === undefined) {
      return res.status(400).json({ message: "Missing budget fields" });
    }

    if (!tripId || Number.isNaN(tripId)) {
      return res.status(400).json({ message: "Invalid trip id" });
    }

    const trip = await getAuthorizedTrip(tripId, userId);
    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    const budgetItem = await prisma.budgetItem.create({
      data: {
        tripId,
        category,
        estimated: Number(estimated),
        actual: Number(actual),
      },
    });

    return res.status(201).json(budgetItem);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create budget item" });
  }
};

export const getBudgetItems = async (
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

    const budgetItems = await prisma.budgetItem.findMany({
      where: { tripId },
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json(budgetItems);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load budget items" });
  }
};

export const updateBudgetItem = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const itemId = Number(req.params.id);
    const { category, estimated, actual } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!itemId || Number.isNaN(itemId)) {
      return res.status(400).json({ message: "Invalid item id" });
    }

    const existing = await prisma.budgetItem.findUnique({
      where: { id: itemId },
      include: { trip: true },
    });

    if (!existing || existing.trip.userId !== userId) {
      return res.status(404).json({ message: "Budget item not found" });
    }

    const data: {
      category?: string;
      estimated?: number;
      actual?: number;
    } = {};

    if (category !== undefined) data.category = category;
    if (estimated !== undefined) data.estimated = Number(estimated);
    if (actual !== undefined) data.actual = Number(actual);

    const item = await prisma.budgetItem.update({
      where: { id: itemId },
      data,
    });

    return res.status(200).json(item);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update budget item" });
  }
};

export const deleteBudgetItem = async (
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

    const existing = await prisma.budgetItem.findUnique({
      where: { id: itemId },
      include: { trip: true },
    });

    if (!existing || existing.trip.userId !== userId) {
      return res.status(404).json({ message: "Budget item not found" });
    }

    await prisma.budgetItem.delete({ where: { id: itemId } });

    return res.status(200).json({ message: "Budget item deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete budget item" });
  }
};
