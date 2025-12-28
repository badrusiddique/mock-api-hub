import cricketTeamsJson from "../../json/cricket-teams.json" assert { type: "json" };
import { filterObjectKeys, getPaginatedPayload } from "../../utils/helpers.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

const getCricketTeams = asyncHandler(async (req, res) => {
  const page = +(req.query.page || 1);
  const limit = +(req.query.limit || 10);
  const query = req.query.query?.toLowerCase(); // search query
  const inc = req.query.inc?.split(","); // only include fields mentioned in this query

  let teamsArray = query
    ? structuredClone(cricketTeamsJson).filter((team) => {
        return (
          team.name.toLowerCase().includes(query) ||
          team.nickname.toLowerCase().includes(query) ||
          team.code.toLowerCase().includes(query)
        );
      })
    : structuredClone(cricketTeamsJson);

  const paginatedTeams = getPaginatedPayload(teamsArray, page, limit);
  const updatedTeams = inc
    ? filterObjectKeys(inc, paginatedTeams.data)
    : paginatedTeams.data;

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        ...paginatedTeams,
        data: updatedTeams,
      },
      "Cricket teams fetched successfully"
    )
  );
});

const getTeamById = asyncHandler(async (req, res) => {
  const { teamId } = req.params;
  const team = cricketTeamsJson.find((team) => +team.id === +teamId);
  if (!team) {
    throw new ApiError(404, "Team does not exist.");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, team, "Team fetched successfully"));
});

const getRandomTeam = asyncHandler(async (req, res) => {
  const teamsArray = cricketTeamsJson;
  const randomIndex = Math.floor(Math.random() * teamsArray.length);

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        teamsArray[randomIndex],
        "Random team fetched successfully"
      )
    );
});

export { getCricketTeams, getTeamById, getRandomTeam };
