import { Router } from "express";
import {
  getCricketPlayers,
  getPlayerById,
  getRandomPlayer,
} from "../../controllers/public/cricket-players.controllers.js";

const router = Router();

router.route("/").get(getCricketPlayers);
router.route("/:playerId").get(getPlayerById);
router.route("/player/random").get(getRandomPlayer);

export default router;
