const foodModel = require("../models/foodModel");

async function foodCreate(req, res) {
      if (!req.file) {
        return res.status(400).json({
            message: "Image is required"
        });
    }

      const foodImage = req.file.filename;

      const food = new foodModel({
        name: req.body.name,
        description: req.body.description,
        image: foodImage,
        price: req.body.price,
        category: req.body.category
      })

      try{
        await food.save();

        res.status(201).json({
            message: "food created succesfully",
            food: {
                image: food.image,
                name: food.name,
                description: food.description,
                price: food.price,
                category: food.category
            }
        });

      } catch(error) {
        res.status(500).json({
            message: "unauthorized"
        })
      }
}

async function foodList(req, res) {
    const foods = await foodModel.find({})

    res.status(201).json({
        message: "food listed succesfully",
        data: foods
    })
}

async function removeFood(req, res) {
    const food = await foodModel.findByIdAndDelete(req.body.id)

    res.status(201).json({
        message: "food deleted successfully",
    
    })
}

module.exports = {foodCreate, foodList, removeFood};