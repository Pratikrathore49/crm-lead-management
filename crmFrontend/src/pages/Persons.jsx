import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axiosInstance from "../services/axiosInstance";

const Persons = () => {
  const [persons, setPersons] = useState([]);
  const [editingId, setEditingId] = useState(null); // track which person is being edited

  const {
    register,
    handleSubmit,
    reset,
    setValue, // to pre-fill form for editing
    formState: { errors },
  } = useForm();

  const fetchPersons = async () => {
    const res = await axiosInstance.get("/persons");
    setPersons(res.data.data);
  };

  useEffect(() => {
    fetchPersons();
  }, []);

  const onSubmit = async (data) => {
    if (editingId) {
      // Update person
      await axiosInstance.put(`/persons/${editingId}`, data);
      setEditingId(null); // reset editing
    } else {
      // Add new person
      await axiosInstance.post("/persons", data);
    }
    reset();
    fetchPersons();
  };

  const deletePerson = async (id) => {
    await axiosInstance.delete(`/persons/${id}`);
    // if currently editing this person, reset form
    if (editingId === id) {
      reset();
      setEditingId(null);
    }
    fetchPersons();
  };

  const editPerson = (person) => {
    setEditingId(person._id);
    // pre-fill form values
    setValue("name", person.name);
    setValue("email", person.email);
    setValue("phone", person.phone);
    setValue("education", person.education || "");
    setValue("location", person.location || "");
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Person Management</h1>

      {/* FORM */}
      <div className="bg-white border rounded-lg p-6 mb-10 shadow-sm">
        <h2 className="text-lg font-medium mb-4">
          {editingId ? "Edit Person" : "Add New Person"}
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div>
            <input
              placeholder="Name"
              {...register("name", { required: "Name is required" })}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <input
              placeholder="Email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email address",
                },
              })}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <input
              placeholder="Phone"
              {...register("phone", {
                required: "Phone is required",
                minLength: { value: 10, message: "Must be at least 10 digits" },
              })}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <input
              placeholder="Education"
              {...register("education")}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="md:col-span-2">
            <input
              placeholder="Location"
              {...register("location")}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700"
            >
              {editingId ? "Update Person" : "Add Person"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  reset();
                  setEditingId(null);
                }}
                className="ml-2 bg-gray-500 text-white px-4 py-2 rounded text-sm hover:bg-gray-600"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* LIST */}
      <div className="bg-white border rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-medium mb-4">Persons List</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left px-3 py-2 font-medium">Name</th>
                <th className="text-left px-3 py-2 font-medium">Email</th>
                <th className="text-left px-3 py-2 font-medium">Phone</th>
                <th className="text-left px-3 py-2 font-medium">Education</th>
                <th className="text-left px-3 py-2 font-medium">Location</th>
                <th className="text-left px-3 py-2 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {persons.map((p) => (
                <tr key={p._id} className="border-t">
                  <td className="px-3 py-2">{p.name}</td>
                  <td className="px-3 py-2">{p.email}</td>
                  <td className="px-3 py-2">{p.phone}</td>
                  <td className="px-3 py-2">{p.education || "-"}</td>
                  <td className="px-3 py-2">{p.location || "-"}</td>
                  <td className="px-3 py-2 flex gap-2">
                    <button
                      onClick={() => editPerson(p)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deletePerson(p._id)}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {persons.length === 0 && (
            <p className="text-gray-500 text-center mt-4">
              No persons available
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Persons;
