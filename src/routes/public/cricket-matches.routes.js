import { Router } from "express";
import {
  getCricketMatches,
  getMatchById,
  getRandomMatch,
} from "../../controllers/public/cricket-matches.controllers.js";

const router = Router();

router.route("/").get(getCricketMatches);
router.route("/:matchId").get(getMatchById);
router.route("/match/random").get(getRandomMatch);

export default router;
