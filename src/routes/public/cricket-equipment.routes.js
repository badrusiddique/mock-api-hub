import { Router } from "express";
import {
  getCricketEquipment,
  getEquipmentById,
  getRandomEquipment,
} from "../../controllers/public/cricket-equipment.controllers.js";

const router = Router();

router.route("/").get(getCricketEquipment);
router.route("/:equipmentId").get(getEquipmentById);
router.route("/equipment/random").get(getRandomEquipment);

export default router;
