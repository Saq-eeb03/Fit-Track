import Payment from "../models/paymentModel.js";
import Member from "../models/memberModel.js";

// Create payment
export const createPayment = async (req, res) => {
  try {
    const {
      member,
      memberId,
      amount,
      paymentDate,
      PaymentMethod,
      Remark,
      paymentType, 
    } = req.body;

    const existingMember = await Member.findById(member);

    if (!existingMember) {
      return res.status(404).json({ message: "Member not found" });
    }

    // Create payment record
    const payment = await Payment.create({
      member,
      memberId,
      amount,
      paymentDate,
      PaymentMethod,
      Remark,
    });

    // Only update due date if it's Membership Payment
    if (paymentType === "Membership") {

      let baseDate;

      if (
        existingMember.nextDueDate &&
        new Date(paymentDate) <= new Date(existingMember.nextDueDate)
      ) {
        baseDate = new Date(existingMember.nextDueDate);
      } else {
        baseDate = new Date(paymentDate);
      }

      let nextDueDate = new Date(baseDate);

      switch (existingMember.Plan) {
        case "Monthly":
          nextDueDate.setMonth(nextDueDate.getMonth() + 1);
          break;

        case "Quarterly":
          nextDueDate.setMonth(nextDueDate.getMonth() + 3);
          break;

        case "Half-Yearly":
          nextDueDate.setMonth(nextDueDate.getMonth() + 6);
          break;

        case "Yearly":
          nextDueDate.setFullYear(nextDueDate.getFullYear() + 1);
          break;

        default:
          break;
      }

      await Member.findByIdAndUpdate(member, {
        lastPaymentDate: paymentDate,
        nextDueDate: nextDueDate,
        status: "Active",
      });
    }

    res.status(201).json(payment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all payments
export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("member")
      .sort({ createdAt: -1 });

    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update payment by MongoDB _id
export const updatePayment = async (req, res) => {
  try {
    const updatedPayment = await Payment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedPayment)
      return res.status(404).json({ message: "Payment not found" });

    res.status(200).json(updatedPayment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get payments by MongoDB Member _id
export const getPaymentsByMemberMongoId = async (req, res) => {
  try {
    const payments = await Payment.find({
      member: req.params.id,
    }).sort({ createdAt: -1 });

    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get payments by custom memberId
export const getPaymentsByMemberId = async (req, res) => {
  try {
    const payments = await Payment.find({
      memberId: req.params.memberId,
    }).sort({ createdAt: -1 });

    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete payment by MongoDB _id
export const deletePaymentByMongoId = async (req, res) => {
  try {
    const deletedPayment = await Payment.findByIdAndDelete(req.params.id);

    if (!deletedPayment)
      return res.status(404).json({ message: "Payment not found" });

    res.status(200).json({ message: "Payment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Monthly collection summary
export const monthlyCollectionSummary = async (req, res) => {
  try {
    const summary = await Payment.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$paymentDate" },
            month: { $month: "$paymentDate" },
          },
          totalCollection: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
      {
        $sort: {
          "_id.year": -1,
          "_id.month": -1,
        },
      },
    ]);

    res.status(200).json(summary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};