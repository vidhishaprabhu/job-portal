import {Job} from "../models/job.model.js";
export const registerJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirements,
      salary,
      jobType,
      experienceLevel,
      position,
      location,
      company,
    } = req.body;
    const userId = req.id;
    if (
      !title ||
      !description ||
      !requirements ||
      !salary ||
      !jobType ||
      !experienceLevel ||
      !position ||
      !location ||
      !company
    ) {
      return res.status(400).json({ message: "All Fields are required" });
    }
    const job = await Job.create({
      title,
      description,
      requirements: requirements.split(","),
      salary,
      jobType,
      position,
      company: company,
      createdBy: userId,
    });
    return res.status(200).json({ message: "New job created successfully" });
  } catch (error) {
    return res.status(400).json({ error });
  }
};
export const getJob = async (req, res) => {
  try {
    const keyword=req.query.keyword || "";
    const query={
      $or:[
        {title:{$regex:keyword,$options:"i"}},
        {
          description:{$regex:keyword,$options:"i"}
        }
      ]
    }
    const job=await Job.find(query);
    if(!job){
      return res.status(401).json({message:'Job not found'});
    }
  } catch (error) {
    return res.status(400).json({ error });
  }
};
export const getJobById = async (req, res) => {
  try {
    const id = req.params.id;
    const job = await Job.findById(id);
    if (!job) {
      return res.status(401).json({ message: "Job not found" });
    }
    return res.status(200).json({ job });
  } catch (error) {
    return res.status(400).json({ error });
  }
};
export const updateJob = async (req, res) => {
  try{
  const updateData = { ...req.body };
  const id = req.params.id;
  const job = await Job.findByIdAndUpdate(
    { _id: id, userId: req.id },
    updateData,
    { new: true, runValidators: true },
  );
  if(!job){
    return res.status(401).json({message:'job not found'})
  }
  return res.status(200).json({message:'Job updated successfully'})
  }
  catch(error){
    return res.status(400).json({error});
  }

};
