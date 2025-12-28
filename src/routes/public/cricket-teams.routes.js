import { Router } from "express";
import {
  getCricketTeams,
  getTeamById,
  getRandomTeam,
} from "../../controllers/public/cricket-teams.controllers.js";

const router = Router();

router.route("/").get(getCricketTeams);
router.route("/:teamId").get(getTeamById);
router.route("/team/random").get(getRandomTeam);

export default router;
