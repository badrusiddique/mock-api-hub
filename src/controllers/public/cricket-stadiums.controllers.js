import cricketStadiumsJson from "../../json/cricket-stadiums.json" assert { type: "json" };
import { filterObjectKeys, getPaginatedPayload } from "../../utils/helpers.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

const getCricketStadiums = asyncHandler(async (req, res) => {
  const page = +(req.query.page || 1);
  const limit = +(req.query.limit || 10);
  const query = req.query.query?.toLowerCase(); // search query
  const inc = req.query.inc?.split(","); // only include fields mentioned in this query

  let stadiumsArray = query
    ? structuredClone(cricketStadiumsJson).filter((stadium) => {
        return (
          stadium.name.toLowerCase().includes(query) ||
          stadium.city.toLowerCase().includes(query) ||
          stadium.country.toLowerCase().includes(query)
        );
      })
    : structuredClone(cricketStadiumsJson);

  const paginatedStadiums = getPaginatedPayload(stadiumsArray, page, limit);
  const updatedStadiums = inc
    ? filterObjectKeys(inc, paginatedStadiums.data)
    : paginatedStadiums.data;

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        ...paginatedStadiums,
        data: updatedStadiums,
      },
      "Cricket stadiums fetched successfully"
    )
  );
});

const getStadiumById = asyncHandler(async (req, res) => {
  const { stadiumId } = req.params;
  const stadium = cricketStadiumsJson.find(
    (stadium) => +stadium.id === +stadiumId
  );
  if (!stadium) {
    throw new ApiError(404, "Stadium does not exist.");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, stadium, "Stadium fetched successfully"));
});

const getRandomStadium = asyncHandler(async (req, res) => {
  const stadiumsArray = cricketStadiumsJson;
  const randomIndex = Math.floor(Math.random() * stadiumsArray.length);

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        stadiumsArray[randomIndex],
        "Random stadium fetched successfully"
      )
    );
});

export { getCricketStadiums, getStadiumById, getRandomStadium };
