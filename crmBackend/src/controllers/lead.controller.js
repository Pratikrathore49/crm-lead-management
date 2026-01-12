import { Lead } from "../models/Lead.model.js";
import { Person } from "../models/Person.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";


export const createLead = asyncHandler(async (req, res) => {
  const { leadSource, leadStatus, person } = req.body;

  if (!leadSource || !leadStatus || !person) {
    return res
      .status(400)
      .json(new ApiResponse(400, "Lead source, status and person are required"));
  }

  const personExists = await Person.findById(person);
  if (!personExists) {
    return res
      .status(404)
      .json(new ApiResponse(404, "Linked person not found"));
  }

  const lead = await Lead.create(req.body);

  res.status(201).json(
    new ApiResponse(201, "Lead created successfully", lead)
  );
});


export const getAllLeads = asyncHandler(async (req, res) => {
  const leads = await Lead.find().populate("person");

  res.status(200).json(
    new ApiResponse(200, "Leads fetched successfully", leads)
  );
});


export const getLeadById = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id).populate("person");

  if (!lead) {
    return res
      .status(404)
      .json(new ApiResponse(404, "Lead not found"));
  }

  res.status(200).json(
    new ApiResponse(200, "Lead fetched successfully", lead)
  );
});


export const updateLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    return res
      .status(404)
      .json(new ApiResponse(404, "Lead not found",null));
  }

  const updatedLead = await Lead.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.status(200).json(
    new ApiResponse(200, "Lead updated successfully", updatedLead)
  );
});


export const deleteLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    return res
      .status(404)
      .json(new ApiResponse(404, "Lead not found",null));
  }

  await lead.deleteOne();

  res.status(200).json(
    new ApiResponse(200, "Lead deleted successfully",null)
  );
});
