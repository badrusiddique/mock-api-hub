import cricketMatchesJson from "../../json/cricket-matches.json" assert { type: "json" };
import { filterObjectKeys, getPaginatedPayload } from "../../utils/helpers.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

const getCricketMatches = asyncHandler(async (req, res) => {
  const page = +(req.query.page || 1);
  const limit = +(req.query.limit || 10);
  const query = req.query.query?.toLowerCase(); // search query
  const inc = req.query.inc?.split(","); // only include fields mentioned in this query

  let matchesArray = query
    ? structuredClone(cricketMatchesJson).filter((match) => {
        return (
          match.series.toLowerCase().includes(query) ||
          match.team1.toLowerCase().includes(query) ||
          match.team2.toLowerCase().includes(query) ||
          match.venue.toLowerCase().includes(query) ||
          match.format.toLowerCase().includes(query)
        );
      })
    : structuredClone(cricketMatchesJson);

  const paginatedMatches = getPaginatedPayload(matchesArray, page, limit);
  const updatedMatches = inc
    ? filterObjectKeys(inc, paginatedMatches.data)
    : paginatedMatches.data;

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        ...paginatedMatches,
        data: updatedMatches,
      },
      "Cricket matches fetched successfully"
    )
  );
});

const getMatchById = asyncHandler(async (req, res) => {
  const { matchId } = req.params;
  const match = cricketMatchesJson.find(
    (match) => match.matchId === matchId
  );
  if (!match) {
    throw new ApiError(404, "Match does not exist.");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, match, "Match fetched successfully"));
});

const getRandomMatch = asyncHandler(async (req, res) => {
  const matchesArray = cricketMatchesJson;
  const randomIndex = Math.floor(Math.random() * matchesArray.length);

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        matchesArray[randomIndex],
        "Random match fetched successfully"
      )
    );
});

export { getCricketMatches, getMatchById, getRandomMatch };
