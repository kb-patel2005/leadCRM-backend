import express from "express";

import {
createLead,
getLeads,
updateLeadStatus,
assignLead
}
from "../controllers/leadController.js";


import authMiddleware from "../middleware/authMiddleware.js";

import roleMiddleware from "../middleware/roleMiddleware.js";


const router = express.Router();



// Public Form

router.post(
"/public",
createLead
);



// Protected

router.get(
"/",
authMiddleware,
getLeads
);



router.put(
"/:id/status",
authMiddleware,
updateLeadStatus
);



// Admin Only

router.put(
"/:id/assign",
authMiddleware,
roleMiddleware("ADMIN"),
assignLead
);



export default router;