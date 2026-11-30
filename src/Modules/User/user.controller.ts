import { Router } from "express";
import type { Request } from "express";
import userService from "./user.service.js";
import { authenticate } from "../../middleware/authentication.middleware.js";
import { multerUpload } from "../../middleware/multer.middleware.js";

const userController = Router();
const me = (req: Request) => String(req.authUser._id);
const param = (req: Request, name: string) => String(req.params[name]);
const num = (value: unknown, fallback: number) => (Number.isFinite(Number(value)) && value ? Number(value) : fallback);

userController.get("/health", (req, res) => {
  res.json(userService.healthCheck(req, res));
});

// ---- profile picture
userController.post("/profile-picture", authenticate, multerUpload.single("file"),
  (req, res) => userService.uploadProfilePicture(req, res));

userController.get("/profile-picture", authenticate,
  (req, res) => userService.getProfilePicture(req, res));

userController.delete("/profile-picture", authenticate,
  (req, res) => userService.deleteProfilePicture(req, res));

// ---- profile retrieval & updates
userController.get("/profile", authenticate, async (req, res) => {
  res.json({ data: await userService.getMyProfile(req.authUser) });
});

userController.patch("/profile", authenticate, async (req, res) => {
  res.json({ message: "Profile updated", data: await userService.updateProfile(me(req), req.body) });
});

// ---- search & suggestions
userController.get("/search", authenticate, async (req, res) => {
  const { q, page, limit } = req.query;
  res.json({ data: await userService.searchUsers(me(req), String(q ?? ""), num(page, 1), num(limit, 10)) });
});

userController.get("/suggestions", authenticate, async (req, res) => {
  res.json({ data: await userService.getSuggestions(me(req), num(req.query.limit, 10)) });
});

// ---- account settings & privacy
userController.get("/settings", authenticate, (req, res) => {
  res.json({ data: userService.getSettings(req.authUser) });
});

userController.patch("/settings/privacy", authenticate, async (req, res) => {
  res.json({ message: "Privacy updated", data: await userService.updatePrivacy(me(req), req.body.isPrivate) });
});

userController.patch("/settings/password", authenticate, async (req, res) => {
  await userService.changePassword(req.authUser, req.body);
  res.json({ message: "Password changed successfully" });
});

// ---- follow system (own lists + requests)
userController.get("/followers", authenticate, async (req, res) => {
  res.json({ data: await userService.getFollowers(me(req)) });
});

userController.get("/following", authenticate, async (req, res) => {
  res.json({ data: await userService.getFollowing(me(req)) });
});

userController.get("/follow-requests", authenticate, async (req, res) => {
  res.json({ data: await userService.getFollowRequests(me(req)) });
});

userController.patch("/follow-requests/:followerId/accept", authenticate, async (req, res) => {
  await userService.acceptFollowRequest(me(req), param(req, "followerId"));
  res.json({ message: "Follow request accepted" });
});

userController.delete("/follow-requests/:followerId", authenticate, async (req, res) => {
  await userService.rejectFollowRequest(me(req), param(req, "followerId"));
  res.json({ message: "Follow request rejected" });
});

userController.post("/:id/follow", authenticate, async (req, res) => {
  const result = await userService.follow(me(req), param(req, "id"));
  res.status(201).json({ message: result.status === "pending" ? "Follow request sent" : "Followed", data: result });
});

userController.delete("/:id/follow", authenticate, async (req, res) => {
  await userService.unfollow(me(req), param(req, "id"));
  res.json({ message: "Unfollowed" });
});

// keep last: "/:id" would swallow the fixed paths above
userController.get("/:id", authenticate, async (req, res) => {
  res.json({ data: await userService.getProfileById(req.authUser, param(req, "id")) });
});

export default userController;
