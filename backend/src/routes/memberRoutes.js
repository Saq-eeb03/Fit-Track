import express from "express";
import {
  createMember,
  getAllMembers,
  getMemberByMongoId,
  getMemberByMemberId,
  updateMemberByMongoId,
  updateMemberByMemberId,
  deleteMemberByMongoId,
  deleteMemberByMemberId,
  searchMembers,
  filterMembers
} from "../controllers/memberController.js";

const router = express.Router();

router.post("/", createMember);

router.get("/", getAllMembers);

router.get("/filter", filterMembers);

router.get("/search/:key", searchMembers);

router.get("/id/:id", getMemberByMongoId);

router.get("/memberid/:memberId", getMemberByMemberId);

router.put("/id/:id", updateMemberByMongoId);

router.put("/memberid/:memberId", updateMemberByMemberId);

router.delete("/id/:id", deleteMemberByMongoId);

router.delete("/memberid/:memberId", deleteMemberByMemberId);

export default router;