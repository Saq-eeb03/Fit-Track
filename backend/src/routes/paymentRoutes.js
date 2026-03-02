import express from "express";
import {
  createPayment,
  getAllPayments,
  updatePayment,
  getPaymentsByMemberMongoId,
  getPaymentsByMemberId,
  deletePaymentByMongoId,
  monthlyCollectionSummary
} from "../controllers/paymentController.js";

const router = express.Router();

router.post("/", createPayment);

router.get("/", getAllPayments);

router.get("/member/id/:id", getPaymentsByMemberMongoId);

router.get("/member/memberid/:memberId", getPaymentsByMemberId);

router.get("/summary/monthly", monthlyCollectionSummary);

router.delete("/id/:id", deletePaymentByMongoId);

router.put("/:id", updatePayment);

export default router;