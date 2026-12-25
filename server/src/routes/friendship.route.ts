import { Router } from "express";
import { userAuth } from "../middlewares/userAuth.middleware.ts";
import { getIncomingFriendRequestCountController, snedFriendRequestToUserController } from "../controllers/friendship.controller.ts";

const router = Router()

router.route("/request").post(userAuth, snedFriendRequestToUserController)
router.route("/incoming/count").get(userAuth, getIncomingFriendRequestCountController)

export default router;



