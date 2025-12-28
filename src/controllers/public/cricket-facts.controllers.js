import cricketFactsJson from "../../json/cricket-facts.json" assert { type: "json" };
import { filterObjectKeys, getPaginatedPayload } from "../../utils/helpers.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

const getCricketFacts = asyncHandler(async (req, res) => {
  const page = +(req.query.page || 1);
  const limit = +(req.query.limit || 10);
  const query = req.query.query?.toLowerCase(); // search query
  const inc = req.query.inc?.split(","); // only include fields mentioned in this query

  let factsArray = query
    ? structuredClone(cricketFactsJson).filter((fact) => {
        return (
          fact.fact.toLowerCase().includes(query) ||
          fact.category.toLowerCase().includes(query)
        );
      })
    : structuredClone(cricketFactsJson);

  const paginatedFacts = getPaginatedPayload(factsArray, page, limit);
  const updatedFacts = inc
    ? filterObjectKeys(inc, paginatedFacts.data)
    : paginatedFacts.data;

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        ...paginatedFacts,
        data: updatedFacts,
      },
      "Cricket facts fetched successfully"
    )
  );
});

const getFactById = asyncHandler(async (req, res) => {
  const { factId } = req.params;
  const fact = cricketFactsJson.find((fact) => +fact.id === +factId);
  if (!fact) {
    throw new ApiError(404, "Fact does not exist.");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, fact, "Fact fetched successfully"));
});

const getRandomFact = asyncHandler(async (req, res) => {
  const factsArray = cricketFactsJson;
  const randomIndex = Math.floor(Math.random() * factsArray.length);

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        factsArray[randomIndex],
        "Random fact fetched successfully"
      )
    );
});

export { getCricketFacts, getFactById, getRandomFact };
