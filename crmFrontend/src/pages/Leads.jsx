import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axiosInstance from "../services/axiosInstance";

const Leads = () => {
  const [persons, setPersons] = useState([]);
  const [leads, setLeads] = useState([]);
  const [editingId, setEditingId] = useState(null); // track lead being edited

  const {
    register,
    handleSubmit,
    reset,
    setValue, // to pre-fill form for editing
    formState: { errors },
  } = useForm();

  const fetchData = async () => {
    const personsRes = await axiosInstance.get("/persons");
    const leadsRes = await axiosInstance.get("/leads");

    setPersons(personsRes.data.data);
    setLeads(leadsRes.data.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const sourceApp = [
    "LinkedIn",
    "InstaGram",
    "Youtube",
    "Whatsapp",
    "Website",
    "Referral",
    "Email",
    "Other",
  ];

  const leadStatus = ["New", "Contacted", "In Progress", "Converted", "Lost"];

  const onSubmit = async (data) => {
    if (editingId) {
      await axiosInstance.put(`/leads/${editingId}`, {
        ...data,
        expectedValue: Number(data.expectedValue),
      });
      setEditingId(null);
    } else {
      await axiosInstance.post("/leads", {
        ...data,
        expectedValue: Number(data.expectedValue),
      });
    }
    reset();
    fetchData();
  };

  const deleteLead = async (id) => {
    await axiosInstance.delete(`/leads/${id}`);
    if (editingId === id) {
      reset();
      setEditingId(null);
    }
    fetchData();
  };

  const editLead = (lead) => {
    setEditingId(lead._id);
    setValue("leadSource", lead.leadSource);
    setValue("leadStatus", lead.leadStatus);
    setValue("expectedValue", lead.expectedValue);
    setValue("notes", lead.notes || "");
    setValue("person", lead.person?._id || "");
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Lead Management</h1>

      {/* FORM */}
      <div className="bg-white border rounded-lg p-6 mb-10 shadow-sm">
        <h2 className="text-lg font-medium mb-4">
          {editingId ? "Edit Lead" : "Add New Lead"}
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div>
            <select
              {...register("leadSource", { required: "Lead source is required" })}
              className="w-full border text-black rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Select Source</option>
              {sourceApp.map((item, idx) => (
                <option key={idx} value={item}>
                  {item}
                </option>
              ))}
            </select>
            {errors.leadSource && (
              <p className="text-red-500 text-xs mt-1">{errors.leadSource.message}</p>
            )}
          </div>

          <div>
            <select
              {...register("leadStatus", { required: "Lead status is required" })}
              className="w-full border text-black rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Lead Status</option>
              {leadStatus.map((item, idx) => (
                <option key={idx} value={item}>
                  {item}
                </option>
              ))}
            </select>
            {errors.leadStatus && (
              <p className="text-red-500 text-xs mt-1">{errors.leadStatus.message}</p>
            )}
          </div>

          <div>
            <input
              type="number"
              placeholder="Expected Value"
              {...register("expectedValue", {
                required: "Expected value is required",
                min: { value: 0, message: "Value must be positive" },
              })}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.expectedValue && (
              <p className="text-red-500 text-xs mt-1">{errors.expectedValue.message}</p>
            )}
          </div>

          <div>
            <select
              {...register("person", { required: "Please select a person" })}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Select Person</option>
              {persons.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </select>
            {errors.person && (
              <p className="text-red-500 text-xs mt-1">{errors.person.message}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <textarea
              rows="3"
              placeholder="Notes"
              {...register("notes")}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="md:col-span-2 flex gap-2">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700"
            >
              {editingId ? "Update Lead" : "Add Lead"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  reset();
                  setEditingId(null);
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded text-sm hover:bg-gray-600"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* LIST */}
      <div className="bg-white border rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-medium mb-4">Leads List</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left px-3 py-2 font-medium">Source</th>
                <th className="text-left px-3 py-2 font-medium">Status</th>
                <th className="text-left px-3 py-2 font-medium">Person</th>
                <th className="text-left px-3 py-2 font-medium">Value</th>
                <th className="text-left px-3 py-2 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l._id} className="border-t">
                  <td className="px-3 py-2">{l.leadSource}</td>
                  <td className="px-3 py-2">{l.leadStatus}</td>
                  <td className="px-3 py-2">{l.person?.name}</td>
                  <td className="px-3 py-2">{l.expectedValue}</td>
                  <td className="px-3 py-2 flex gap-2">
                    <button
                      onClick={() => editLead(l)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteLead(l._id)}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {leads.length === 0 && (
            <p className="text-gray-500 text-center mt-4">No leads available</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Leads;
