import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";

const CreateMemberPage = () => {
  const navigate = useNavigate();

  const PLAN_AMOUNTS = {
    Monthly: 1200,
    Quarterly: 3000,
    "Half-Yearly": 6900,
    Yearly: 10500,
  };

  const [formData, setFormData] = useState({
    Name: "",
    phone: "",
    email: "",
    startDate: "",
    Plan: "Monthly",
    status: "Active",
  });

  const [addPaymentNow, setAddPaymentNow] = useState(false);
  const [paymentData, setPaymentData] = useState({
    amount: "",
    PaymentMethod: "Cash",
    paymentDate: new Date().toISOString().slice(0, 10),
    Remark: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!addPaymentNow) return;

    setPaymentData((prev) => ({
      ...prev,
      amount: PLAN_AMOUNTS[formData.Plan] || "",
    }));
  }, [formData.Plan, addPaymentNow]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPaymentData({ ...paymentData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(formData.phone)) {
      toast.error("Phone number must be exactly 10 digits");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Enter a valid email address");
      return;
    }

    try {
      setLoading(true);

      const memberRes = await axiosInstance.post("/members", formData);
      const createdMember = memberRes.data;

      if (addPaymentNow) {
        if (!paymentData.amount || Number(paymentData.amount) <= 0) {
          toast.error("Enter valid payment amount");
          return;
        }

        await axiosInstance.post("/payments", {
          member: createdMember._id,
          memberId: createdMember.memberId,
          amount: Number(paymentData.amount),
          paymentDate: paymentData.paymentDate,
          PaymentMethod: paymentData.PaymentMethod,
          Remark: paymentData.Remark,
          paymentType: "Membership",
        });

        toast.success("Member + Payment created successfully ");
      } else {
        toast.success("Member created successfully ");
      }

      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Failed to create member");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 flex justify-center">
      <div className="w-full max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Add New Member</h1>
            <p className="text-base-content/70 mt-1">
              Create a Fit-Track member profile and assign membership plan.
            </p>
          </div>

          <Link to="/" className="btn btn-outline btn-neutral rounded-2xl">
            ← Back to Dashboard
          </Link>
        </div>

        <div className="card bg-base-200 shadow-xl border border-base-300 rounded-3xl">
          <div className="card-body">
            <form onSubmit={handleSubmit} className="grid gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Full Name</span>
                  </label>
                  <input
                    type="text"
                    name="Name"
                    placeholder="Enter full name"
                    className="input input-bordered w-full rounded-2xl"
                    value={formData.Name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="label">
                    <span className="label-text font-semibold">
                      Phone Number
                    </span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="10-digit phone number"
                    className="input input-bordered w-full rounded-2xl"
                    value={formData.phone}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                      setFormData({ ...formData, phone: val });
                    }}
                    maxLength={10}
                    required
                  />
                </div>

                <div>
                  <label className="label">
                    <span className="label-text font-semibold">
                      Email Address
                    </span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    className="input input-bordered w-full rounded-2xl"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="label">
                    <span className="label-text font-semibold">
                      Joining Date
                    </span>
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    className="input input-bordered w-full rounded-2xl"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="label">
                    <span className="label-text font-semibold">
                      Membership Plan
                    </span>
                  </label>
                  <select
                    name="Plan"
                    className="select select-bordered w-full rounded-2xl"
                    value={formData.Plan}
                    onChange={handleChange}
                    required
                  >
                    <option value="Monthly">Monthly (₹1200)</option>
                    <option value="Quarterly">Quarterly (₹3000)</option>
                    <option value="Half-Yearly">Half-Yearly (₹6900)</option>
                    <option value="Yearly">Yearly (₹10500)</option>
                  </select>
                </div>

                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Status</span>
                  </label>
                  <select
                    name="status"
                    className="select select-bordered w-full rounded-2xl"
                    value={formData.status}
                    onChange={handleChange}
                    required
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div className="hidden md:block"></div>
              </div>

              <div className="p-5 rounded-3xl bg-base-100 border border-base-300">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <h3 className="text-lg font-bold">Add Payment (Optional)</h3>
                    <p className="text-sm text-base-content/70">
                      If payment is collected now, save it along with member.
                    </p>
                  </div>

                  <label className="label cursor-pointer gap-3">
                    <span className="label-text font-semibold">
                      Add Payment Now
                    </span>
                    <input
                      type="checkbox"
                      className="toggle toggle-primary"
                      checked={addPaymentNow}
                      onChange={(e) => setAddPaymentNow(e.target.checked)}
                    />
                  </label>
                </div>

                {addPaymentNow && (
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="label">
                        <span className="label-text font-semibold">
                          Amount (₹)
                        </span>
                      </label>
                      <input
                        type="number"
                        name="amount"
                        placeholder="Enter amount"
                        className="input input-bordered w-full rounded-2xl"
                        value={paymentData.amount}
                        onChange={handlePaymentChange}
                        required={addPaymentNow}
                        disabled
                      />
                      <p className="text-xs text-base-content/60 mt-2">
                        Auto-set based on selected plan.
                      </p>
                    </div>

                    <div>
                      <label className="label">
                        <span className="label-text font-semibold">
                          Payment Method
                        </span>
                      </label>
                      <select
                        name="PaymentMethod"
                        className="select select-bordered w-full rounded-2xl"
                        value={paymentData.PaymentMethod}
                        onChange={handlePaymentChange}
                      >
                        <option value="Cash">Cash</option>
                        <option value="UPI">UPI</option>
                        <option value="Card">Card</option>
                        <option value="Bank Transfer">Bank Transfer</option>
                      </select>
                    </div>

                    <div>
                      <label className="label">
                        <span className="label-text font-semibold">
                          Payment Date
                        </span>
                      </label>
                      <input
                        type="date"
                        name="paymentDate"
                        className="input input-bordered w-full rounded-2xl"
                        value={paymentData.paymentDate}
                        onChange={handlePaymentChange}
                        required={addPaymentNow}
                      />
                    </div>

                    <div>
                      <label className="label">
                        <span className="label-text font-semibold">Note</span>
                      </label>
                      <input
                        type="text"
                        name="Remark"
                        placeholder="Optional note (e.g., Jan fees)"
                        className="input input-bordered w-full rounded-2xl"
                        value={paymentData.Remark}
                        onChange={handlePaymentChange}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  type="button"
                  className="btn btn-outline btn-secondary rounded-2xl"
                  onClick={() => navigate("/")}
                  disabled={loading}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary btn-outline rounded-2xl"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="loading loading-spinner"></span>
                      Creating...
                    </span>
                  ) : (
                    "Create Member"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateMemberPage;