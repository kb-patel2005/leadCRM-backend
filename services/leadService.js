import Lead from "../models/Lead.js";
import Activity from "../models/Activity.js";

export const createLeadService = async (data) => {

    const lead = await Lead.create({
        ...data,
        status:"NEW"
    });


    return lead;

};

export const getLeadsService = async ({
    page = 1,
    limit = 10,
    status,
    assignedTo,
    user
}) => {

    const filter = {};

    if(status){

        filter.status = status;

    }

    if(user.role === "MEMBER"){

        filter.assignedTo = user._id;

    }

    else if(assignedTo){

        filter.assignedTo = assignedTo;

    }

    const skip = (page - 1) * limit;

    const leads = await Lead.find(filter)
    .populate(
        "assignedTo",
        "name email"
    )
    .skip(skip)
    .limit(limit)
    .sort({
        createdAt:-1
    });

    const total = await Lead.countDocuments(filter);

    return {
        leads,
        pagination:{
            page,
            limit,
            total,
            pages:Math.ceil(total / limit)
        }

    };

};

export const assignLeadService = async (
    leadId,
    userId,
    adminId
)=>{

    const lead = await Lead.findById(leadId);

    if(!lead){

        throw new Error(
            "Lead not found"
        );

    }

    lead.assignedTo = userId;

    await lead.save();

    await Activity.create({

        lead:lead._id,

        performedBy:adminId,

        action:"Lead Assigned",

        newValue:userId

    });

    return lead;

};

export const updateLeadStatusService = async(
    leadId,
    status,
    userId
)=>{

    const lead =
    await Lead.findById(leadId);

    if(!lead){

        throw new Error(
            "Lead not found"
        );

    }

    const oldStatus =
    lead.status;

    lead.status = status;

    await lead.save();

    await Activity.create({

        lead:lead._id,

        performedBy:userId,

        action:"Status Changed",

        oldValue:oldStatus,

        newValue:status

    });



    return lead;

};