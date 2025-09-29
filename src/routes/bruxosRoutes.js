import express from "express";
import { getAllBruxos, getBruxosByld, createBruxos, deleteBruxos, updateBruxos} from "../controllers/bruxosController.js";

const router = express.Router();

router.get("/", getAllBruxos);
router.get("/:id", getBruxosByld);
router.post("/", createBruxos);
router.delete("/:id", deleteBruxos);
router.put("/:id", updateBruxos);

export default router;