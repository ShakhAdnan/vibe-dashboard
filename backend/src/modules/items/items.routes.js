import express from "express";
import * as itemController from "./items.controller.js";

const router = express.Router();

router.route("/").get(itemController.getItems).post(itemController.createItem);

export default router;
