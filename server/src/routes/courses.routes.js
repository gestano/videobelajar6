import { Router } from "express";
import { z } from "zod";
import * as repo from "../repos/courseRepo.js";

const router = Router();

const createSchema = z.object({
  title: z.string().min(1, "title wajib"),
  category: z.string().min(1, "category wajib"),
  excerpt: z.string().optional().default(""),
  image: z.string().optional(),
  authorName: z.string().optional(),
  authorRole: z.string().optional(),
  price: z.string().optional().default("Rp 0"),
  rating: z.number().min(0).max(5).optional().default(0),
  reviews: z.number().int().min(0).optional().default(0)
});

const updateSchema = createSchema.partial();

router.get("/", async (req, res, next) => {
  try {
    const data = await repo.findAll(req.query);
    res.json(data);
  } catch (e) { next(e); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const data = await repo.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  } catch (e) { next(e); }
});

router.post("/", async (req, res, next) => {
  try {
    const payload = createSchema.parse(req.body);
    const created = await repo.create(payload);
    res.status(201).json(created);
  } catch (e) { next(e); }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const payload = updateSchema.parse(req.body);
    const updated = await repo.updateById(req.params.id, payload);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (e) { next(e); }
});

router.put("/:id", async (req, res, next) => {
  try {
    const payload = updateSchema.parse(req.body);
    const updated = await repo.updateById(req.params.id, payload);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (e) { next(e); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const ok = await repo.deleteById(req.params.id);
    if (!ok) return res.status(404).json({ message: "Not found" });
    res.status(204).send(); // No Content
  } catch (e) { next(e); }
});

export default router;