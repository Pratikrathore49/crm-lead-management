import { Lead } from "../models/Lead.model.js";
import { Person } from "../models/Person.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const getDashboardStats = asyncHandler(async (req, res) => {
  const totalPersons = await Person.countDocuments();
  const leads = await Lead.find();

  const totalLeads = leads.length;
  const convertedLeads = leads.filter(
    lead => lead.leadStatus === "Converted"
  ).length;

  const totalExpectedRevenue = leads.reduce(
    (sum, lead) => sum + (lead.expectedValue || 0),
    0
  );

  res.status(200).json(
    new ApiResponse(200, "Dashboard stats fetched successfully", {
      totalPersons,
      totalLeads,
      convertedLeads,
      totalExpectedRevenue
    })
  );
});
