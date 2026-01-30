import { Company } from "../models/company.model.js";
export const registerCompany = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Company name is required" });
    }
    const company = await Company.findOne({ name: name});
    if (company) {
      return res
        .status(400)
        .json({ message: "Company name already registered" });
    }
    const createCompany = await Company.create({ name: name, userId: req.id });
    return res
      .status(200)
      .json({
        message: "Company name registered successfully",
        name: createCompany.name,
        Id: createCompany._id,
      });
  } catch (error) {
    return res
      .status(400)
      .json({ error});
  }
};
export const getCompany = async (req, res) => {
  try {
    const userId=req.id;
    const company = await Company.find({userId});
    if(!company){
      return res.status(401).json({message:`Company not found`});
    }
    return res.status(200).json({ company });
  } catch (error) {
    return res.status(400).json({ error });
  }
};
export const getCompanyById=async(req,res)=>{
  try{
    const id=req.params.id;
    const company=await Company.findById(id);
    if(!company){
      return res.status(401).json({message:`Comapny with ${id} not found`});
    }
    return res.status(200).json({company});

  }
  catch(error){
    return res.status(401).json({error});
  }
}
export const updateCompany = async (req, res) => {
  try {
    const id = req.params.id;
    const updateData = { ...req.body };

    console.log(updateData)
    const company = await Company.findOneAndUpdate(
      { _id: id, userId: req.id }, // ensure owner
      updateData,
      { new: true, runValidators: true }
    );
    if (!company) {
      return res.status(404).json({ message: `Company not found or you are not authorized` });
    }

    return res.status(200).json({ message: 'Company updated successfully'});
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error.message });
  }
};
