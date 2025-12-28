import cricketEquipmentJson from "../../json/cricket-equipment.json" assert { type: "json" };
import { filterObjectKeys, getPaginatedPayload } from "../../utils/helpers.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

const getCricketEquipment = asyncHandler(async (req, res) => {
  const page = +(req.query.page || 1);
  const limit = +(req.query.limit || 10);
  const query = req.query.query?.toLowerCase(); // search query
  const inc = req.query.inc?.split(","); // only include fields mentioned in this query

  let equipmentArray = query
    ? structuredClone(cricketEquipmentJson).filter((equipment) => {
        return (
          equipment.title.toLowerCase().includes(query) ||
          equipment.description.toLowerCase().includes(query) ||
          equipment.category.toLowerCase().includes(query) ||
          equipment.brand.toLowerCase().includes(query)
        );
      })
    : structuredClone(cricketEquipmentJson);

  const paginatedEquipment = getPaginatedPayload(
    equipmentArray,
    page,
    limit
  );
  const updatedEquipment = inc
    ? filterObjectKeys(inc, paginatedEquipment.data)
    : paginatedEquipment.data;

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        ...paginatedEquipment,
        data: updatedEquipment,
      },
      "Cricket equipment fetched successfully"
    )
  );
});

const getEquipmentById = asyncHandler(async (req, res) => {
  const { equipmentId } = req.params;
  const equipment = cricketEquipmentJson.find(
    (equipment) => +equipment.id === +equipmentId
  );
  if (!equipment) {
    throw new ApiError(404, "Equipment does not exist.");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, equipment, "Equipment fetched successfully"));
});

const getRandomEquipment = asyncHandler(async (req, res) => {
  const equipmentArray = cricketEquipmentJson;
  const randomIndex = Math.floor(Math.random() * equipmentArray.length);

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        equipmentArray[randomIndex],
        "Random equipment fetched successfully"
      )
    );
});

export { getCricketEquipment, getEquipmentById, getRandomEquipment };
