import Lead from "../models/Lead.js";
import Activity from "../models/Activity.js";



// Public Create Lead

export const createLead = async(req,res)=>{

    try{

        const lead =
        await Lead.create(req.body);



        res.status(201).json({

            message:"Lead created",
            lead

        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};





// Get Leads

export const getLeads = async(req,res)=>{

    try{


        const page =
        Number(req.query.page) || 1;


        const limit =
        Number(req.query.limit) || 10;


        const skip =
        (page-1)*limit;



        let filter={};



        if(req.query.status){

            filter.status=req.query.status;

        }



        if(req.user.role==="MEMBER"){

            filter.assignedTo=req.user.id;

        }



        const leads =
        await Lead.find(filter)
        .populate("assignedTo","name email")
        .skip(skip)
        .limit(limit)
        .sort({
            createdAt:-1
        });



        const total =
        await Lead.countDocuments(filter);



        res.json({

            page,

            total,

            totalPages:
            Math.ceil(total/limit),

            leads

        });



    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};





// Update Lead Status

export const updateLeadStatus = async(req,res)=>{


    try{


        const lead =
        await Lead.findById(req.params.id);



        if(!lead){

            return res.status(404).json({
                message:"Lead not found"
            });

        }



        const oldStatus =
        lead.status;



        lead.status =
        req.body.status;


        await lead.save();



        await Activity.create({

            lead:lead._id,

            performedBy:req.user.id,

            action:"Status Changed",

            oldValue:oldStatus,

            newValue:lead.status

        });



        res.json({

            message:"Status updated",

            lead

        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};





// Assign Lead (Admin)

export const assignLead = async(req,res)=>{

    try{


        const lead =
        await Lead.findById(req.params.id);


        lead.assignedTo =
        req.body.userId;


        await lead.save();



        await Activity.create({

            lead:lead._id,

            performedBy:req.user.id,

            action:"Lead Assigned"

        });



        res.json({

            message:"Lead assigned",

            lead

        });



    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};