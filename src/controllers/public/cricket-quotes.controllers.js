import cricketQuotesJson from "../../json/cricket-quotes.json" assert { type: "json" };
import { filterObjectKeys, getPaginatedPayload } from "../../utils/helpers.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

const getCricketQuotes = asyncHandler(async (req, res) => {
  const page = +(req.query.page || 1);
  const limit = +(req.query.limit || 10);
  const query = req.query.query?.toLowerCase(); // search query
  const inc = req.query.inc?.split(","); // only include fields mentioned in this query

  let quotesArray = query
    ? structuredClone(cricketQuotesJson).filter((quote) => {
        return (
          quote.author.toLowerCase().includes(query) ||
          quote.content.toLowerCase().includes(query)
        );
      })
    : structuredClone(cricketQuotesJson);

  const paginatedQuotes = getPaginatedPayload(quotesArray, page, limit);
  const updatedQuotes = inc
    ? filterObjectKeys(inc, paginatedQuotes.data)
    : paginatedQuotes.data;

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        ...paginatedQuotes,
        data: updatedQuotes,
      },
      "Cricket quotes fetched successfully"
    )
  );
});

const getQuoteById = asyncHandler(async (req, res) => {
  const { quoteId } = req.params;
  const quote = cricketQuotesJson.find((quote) => +quote.id === +quoteId);
  if (!quote) {
    throw new ApiError(404, "Quote does not exist.");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, quote, "Quote fetched successfully"));
});

const getRandomQuote = asyncHandler(async (req, res) => {
  const quotesArray = cricketQuotesJson;
  const randomIndex = Math.floor(Math.random() * quotesArray.length);

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        quotesArray[randomIndex],
        "Random quote fetched successfully"
      )
    );
});

export { getCricketQuotes, getQuoteById, getRandomQuote };
