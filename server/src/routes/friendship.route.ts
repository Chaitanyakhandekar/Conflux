import { Router } from "express";
import { userAuth } from "../middlewares/userAuth.middleware.ts";
import { snedFriendRequestToUserController } from "../controllers/friendship.controller.ts";

const router = Router()

router.route("/request").post(userAuth, snedFriendRequestToUserController)

export default router;