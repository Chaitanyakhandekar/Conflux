import { Router } from "express";
import { userAuth } from "../middlewares/userAuth.middleware.ts";
import { acceptFriendRequestController, getIncomingFriendRequestCountController, getIncomingFriendRequestsController, rejectFriendRequestController, snedFriendRequestToUserController } from "../controllers/friendship.controller.ts";

const router = Router()

router.route("/request").post(userAuth, snedFriendRequestToUserController)
router.route("/incoming/count").get(userAuth, getIncomingFriendRequestCountController)
router.route("/incoming").get(userAuth, getIncomingFriendRequestsController)
router.route("/accept").post(userAuth, acceptFriendRequestController)
router.route("/reject").post(userAuth, rejectFriendRequestController)

export default router;



