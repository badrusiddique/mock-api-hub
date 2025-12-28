import { Router } from "express";
import {
  getCricketQuotes,
  getQuoteById,
  getRandomQuote,
} from "../../controllers/public/cricket-quotes.controllers.js";

const router = Router();

router.route("/").get(getCricketQuotes);
router.route("/:quoteId").get(getQuoteById);
router.route("/quote/random").get(getRandomQuote);

export default router;
