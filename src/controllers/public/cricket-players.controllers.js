import cricketPlayersJson from "../../json/cricket-players.json" assert { type: "json" };
import { filterObjectKeys, getPaginatedPayload } from "../../utils/helpers.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

const getCricketPlayers = asyncHandler(async (req, res) => {
  const page = +(req.query.page || 1);
  const limit = +(req.query.limit || 10);
  const query = req.query.query?.toLowerCase(); // search query
  const inc = req.query.inc?.split(","); // only include fields mentioned in this query

  let playersArray = query
    ? structuredClone(cricketPlayersJson).filter((player) => {
        return (
          player.name.toLowerCase().includes(query) ||
          player.country.toLowerCase().includes(query) ||
          player.role.toLowerCase().includes(query) ||
          player.nickname.toLowerCase().includes(query)
        );
      })
    : structuredClone(cricketPlayersJson);

  const paginatedPlayers = getPaginatedPayload(
    playersArray,
    page,
    limit
  );
  const updatedPlayers = inc
    ? filterObjectKeys(inc, paginatedPlayers.data)
    : paginatedPlayers.data;

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        ...paginatedPlayers,
        data: updatedPlayers,
      },
      "Cricket players fetched successfully"
    )
  );
});

const getPlayerById = asyncHandler(async (req, res) => {
  const { playerId } = req.params;
  const player = cricketPlayersJson.find(
    (player) => +player.id === +playerId
  );
  if (!player) {
    throw new ApiError(404, "Player does not exist.");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, player, "Player fetched successfully"));
});

const getRandomPlayer = asyncHandler(async (req, res) => {
  const playersArray = cricketPlayersJson;
  const randomIndex = Math.floor(Math.random() * playersArray.length);

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        playersArray[randomIndex],
        "Random player fetched successfully"
      )
    );
});

export { getCricketPlayers, getPlayerById, getRandomPlayer };
