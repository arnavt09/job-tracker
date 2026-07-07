const Job = require('../models/Jobs');

async function addJob(req, res) {
  try {
    const job = new Job({
    company: req.body.company,
    position: req.body.position,
    status: req.body.status,
    location: req.body.location,
    salary: req.body.salary,
    notes: req.body.notes,
    userId: req.body.userId    
    });

    await job.save();

    res.status(201).json({
      message: 'Job added successfully',
      job: job  
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add job', error: message });
  }  
}

async function getJobs(req, res) {
  try {
    const jobs = await job.find();
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to get jobs', error: error.message });
  } 
}

async function getJobsById(req, res) {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });  
    }

    res.json({
      message: 'Job updated successfully',
      job: job  
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update job', error: error.message });
  } 
}

async function deleteJob(req, res) {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);

    if (!job) {
       return res.status(404).json({ message: 'Job not found' }); 
    }

    res.json({message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete job', error: error.message });
  }  
}

module.exports = {
  addJob,
  getJobs,
  getJobsById,
  updateJob,
  deleteJob
};