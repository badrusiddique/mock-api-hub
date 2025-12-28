import { Router } from "express";
import {
  getCricketFacts,
  getFactById,
  getRandomFact,
} from "../../controllers/public/cricket-facts.controllers.js";

const router = Router();

router.route("/").get(getCricketFacts);
router.route("/:factId").get(getFactById);
router.route("/fact/random").get(getRandomFact);

export default router;
