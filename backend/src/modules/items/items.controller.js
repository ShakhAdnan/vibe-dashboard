import * as itemService from "./items.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import { sendResponse } from "../../utils/response.js";

export const getItems = asyncHandler(async (req, res) => {
  const { search, category, page, limit } = req.query;

  const { items, pagination } = await itemService.getItems({
    search,
    category,
    page,
    limit,
  });

  return sendResponse(
    res,
    200,
    items,
    "Items fetched successfully",
    pagination,
  );
});

export const createItem = asyncHandler(async (req, res) => {
  const item = await itemService.createItem(req.body);
  return sendResponse(res, 201, item, "Item created successfully");
});
