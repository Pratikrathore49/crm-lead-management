import { Person } from "../models/Person.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const createPerson = asyncHandler(async (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    return res
      .status(400)
      .json(new ApiResponse(400, "Name, email and phone are required"));
  }

  const existingPerson = await Person.findOne({ email });
  if (existingPerson) {
    return res
      .status(409)
      .json(new ApiResponse(409, "Person already exists with this email"));
  }

  const person = await Person.create(req.body);

  res.status(201).json(
    new ApiResponse(201, "Person created successfully", person)
  );
});


export const getAllPersons = asyncHandler(async (req, res) => {
  const persons = await Person.find();

  res.status(200).json(
    new ApiResponse(200, "Persons fetched successfully", persons)
  );
});

export const getPersonById = asyncHandler(async (req, res) => {
  const person = await Person.findById(req.params.id);

  if (!person) {
    return res
      .status(404)
      .json(new ApiResponse(404, "Person not found"));
  }

  res.status(200).json(
    new ApiResponse(200, "Person fetched successfully", person)
  );
});


export const updatePerson = asyncHandler(async (req, res) => {
  const person = await Person.findById(req.params.id);

  if (!person) {
    return res
      .status(404)
      .json(new ApiResponse(404, "Person not found"));
  }

  const updatedPerson = await Person.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.status(200).json(
    new ApiResponse(200, "Person updated successfully", updatedPerson)
  );
});


export const deletePerson = asyncHandler(async (req, res) => {
  const person = await Person.findById(req.params.id);

  if (!person) {
    return res
      .status(404)
      .json(new ApiResponse(404, "Person not found"));
  }

  await person.deleteOne();

  res.status(200).json(
    new ApiResponse(200, "Person deleted successfully")
  );
});
