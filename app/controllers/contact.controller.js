/*
exports.create = (req, res) => { 
    res.send({ message: "create handler" }); 
}; 
exports.findALL = (req, res) => { 
    res.send({ message: "findAll handler" }); 
}; 
exports.findOne = (req, res) => { 
    res.send({ message: "findOne handler" }); 
}; 

exports.update = (req, res) => { 
    res.send({ message: "update handler" }); 
}; 

exports.delete = (req, res) => { 
    res.send({ message: "delete handler" }); 
}; 

exports.deleteALL = (req, res) => { 
    res.send({ message: "deleteAll handler" }); 
}; 

exports.findALLFavorite = (req, res) => { 
    res.send({ message: "findAllFavorite handler" }); 
}; 
*/
// app/controllers/contact.controller.js

module.exports = {
    create: (req, res) => {
        res.send({ message: "create handler" });
    },

    findAll: (req, res) => {
        res.send({ message: "findAll handler" });
    },

    findOne: (req, res) => {
        res.send({ message: "findOne handler" });
    },
    
    update: (req, res) => {
        res.send({ message: "update handler" });
    },
    
    delete: (req, res) => {
        res.send({ message: "delete handler" });
    },
    
    deleteAll: (req, res) => {
        res.send({ message: "deleteAll handler" });
    },
    
    findAllFavorite: (req, res) => {
        res.send({ message: "findAllFavorite handler" });
    },
};
