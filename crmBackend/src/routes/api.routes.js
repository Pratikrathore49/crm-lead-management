import express from "express";
const router = express.Router();
import personRoutes from "../routes/person.routes.js";
import leadRoutes from "../routes/lead.routes.js";
import dashboardRoutes from "../routes/dashboard.routes.js";

router.use("/persons", personRoutes);
router.use("/leads", leadRoutes);
router.use("/dashboard", dashboardRoutes);
export default router;