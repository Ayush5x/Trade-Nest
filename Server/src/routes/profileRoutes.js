const express = require('express');
const Profile = require('../model/profile');
const router =express.Router();
router.post('/',async (req,res) => {
    try{
        const profile = await Profile.create(req.body);
        res.status(201).json(profile);
    
    } catch (err){
         res.status(400).json({message: err.message});
    }
});

router.put('/:id', async (req, res) => {
    try{
        const profile = await Profile.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!profile) return res.status(404).json({ message: 'Profile not found'});
        res.json(profile);
    
    }catch (err) {
        res.status(400).json({ message: err.message});
    }
});

module.exports = router;
