import { Router } from "express";
import { userAuth } from "../middlewares/userAuth.middleware.ts";
import { getIncomingFriendRequestCountController, getIncomingFriendRequestsController, snedFriendRequestToUserController } from "../controllers/friendship.controller.ts";

const router = Router()

router.route("/request").post(userAuth, snedFriendRequestToUserController)
router.route("/incoming/count").get(userAuth, getIncomingFriendRequestCountController)
router.route("/incoming").get(userAuth, getIncomingFriendRequestsController)

export default router;



