import Member from "../models/memberModel.js";
import Payment from "../models/paymentModel.js";

// Create member
export const createMember = async (req, res) => {
  try {
    const {
      Name,
      phone,
      email,
      startDate,
      Plan,
      status,
      lastPaymentDate,
      nextDueDate,
    } = req.body;

    const lastMember = await Member.findOne().sort({ createdAt: -1 });

    let newId = 1;

    if (lastMember) {
      const lastNumber = parseInt(lastMember.memberId.split("-")[1]);
      newId = lastNumber + 1;
    }

    const memberId = `FT-${String(newId).padStart(3, "0")}`;

    const member = await Member.create({
      memberId,
      Name,
      phone,
      email,
      startDate,
      Plan,
      status,
      lastPaymentDate,
      nextDueDate,
    });

    res.status(201).json(member);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Auto overdue checker
const checkAndUpdateOverdue = async (member) => {
  const today = new Date();

  if (
    member.nextDueDate &&
    today > new Date(member.nextDueDate) &&
    member.status !== "Active"
  ) {
    member.status = "Overdue";
    await member.save();
  }

  return member;
};

// Get all members
export const getAllMembers = async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });

    const updatedMembers = await Promise.all(
      members.map((member) => checkAndUpdateOverdue(member))
    );

    res.status(200).json(updatedMembers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get member by MongoDB _id
export const getMemberByMongoId = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member)
      return res.status(404).json({ message: "Member not found" });

    await checkAndUpdateOverdue(member);

    res.status(200).json(member);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get member by custom memberId
export const getMemberByMemberId = async (req, res) => {
  try {
    const member = await Member.findOne({
      memberId: req.params.memberId,
    });

    if (!member)
      return res.status(404).json({ message: "Member not found" });

    await checkAndUpdateOverdue(member);

    res.status(200).json(member);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update member by MongoDB _id
export const updateMemberByMongoId = async (req, res) => {
  try {
    const updatedMember = await Member.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedMember)
      return res.status(404).json({ message: "Member not found" });

    res.status(200).json(updatedMember);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update member by custom memberId
export const updateMemberByMemberId = async (req, res) => {
  try {
    const updatedMember = await Member.findOneAndUpdate(
      { memberId: req.params.memberId },
      req.body,
      { new: true }
    );

    if (!updatedMember)
      return res.status(404).json({ message: "Member not found" });

    res.status(200).json(updatedMember);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete member by MongoDB _id
export const deleteMemberByMongoId = async (req, res) => {
  try {
    const deletedMember = await Member.findByIdAndDelete(req.params.id);

    if (!deletedMember)
      return res.status(404).json({ message: "Member not found" });

    res.status(200).json({ message: "Member deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete member by custom memberId
export const deleteMemberByMemberId = async (req, res) => {
  try {
    const deletedMember = await Member.findOneAndDelete({
      memberId: req.params.memberId,
    });

    if (!deletedMember)
      return res.status(404).json({ message: "Member not found" });

    res.status(200).json({ message: "Member deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search members
export const searchMembers = async (req, res) => {
  try {
    const key = req.params.key;

    const members = await Member.find({
      $or: [
        { Name: { $regex: key, $options: "i" } },
        { email: { $regex: key, $options: "i" } },
        { memberId: { $regex: key, $options: "i" } },
      ],
    });

    res.status(200).json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Filter members
export const filterMembers = async (req, res) => {
  try {
    const { Plan, status, startDateFrom, startDateTo } = req.query;

    const filter = {};

    if (Plan) filter.Plan = Plan;
    if (status) filter.status = status;

    if (startDateFrom && startDateTo) {
      filter.startDate = {
        $gte: new Date(startDateFrom),
        $lte: new Date(startDateTo),
      };
    }

    const members = await Member.find(filter).sort({ createdAt: -1 });

    res.status(200).json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Dashboard stats
export const getDashboardStats = async (req, res) => {
  try {
    const totalMembers = await Member.countDocuments();
    const activeMembers = await Member.countDocuments({ status: "Active" });
    const overdueMembers = await Member.countDocuments({ status: "Overdue" });

    const totalCollection = await Payment.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    res.status(200).json({
      totalMembers,
      activeMembers,
      overdueMembers,
      totalRevenue: totalCollection[0]?.total || 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};