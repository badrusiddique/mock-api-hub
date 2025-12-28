import { Router } from "express";
import {
  getCricketStadiums,
  getStadiumById,
  getRandomStadium,
} from "../../controllers/public/cricket-stadiums.controllers.js";

const router = Router();

router.route("/").get(getCricketStadiums);
router.route("/:stadiumId").get(getStadiumById);
router.route("/stadium/random").get(getRandomStadium);

export default router;
