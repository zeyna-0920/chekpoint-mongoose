// --- CONFIGURATION INITIALE ---
require('dotenv').config();
const mongoose = require('mongoose');

// Connexion à la base de données MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Connexion à la base de données réussie !"))
.catch(err => console.error("Erreur de connexion :", err));

// --- CRÉATION DU SCHÉMA ET DU MODÈLE ---

// Définition du prototype de Personne
const personSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: Number,
    favoriteFoods: [String]
});

// Création du modèle 'Person' à partir du schéma
const Person = mongoose.model('Person', personSchema);

// --- FONCTIONS DE MANIPULATION DES DONNÉES ---

/**
 * Créer et sauvegarder un enregistrement d'un modèle
 */
const createAndSavePerson = (done) => {
    const unePersonne = new Person({
        name: "Amadou",
        age: 30,
        favoriteFoods: ["Thieboudienne", "Burger"]
    });

    unePersonne.save((err, data) => {
        if (err) return console.error(err);
        done(null, data);
    });
};

/**
 * Créer de nombreux enregistrements avec model.create()
 */
const createManyPeople = (arrayOfPeople, done) => {
    Person.create(arrayOfPeople, (err, people) => {
        if (err) return console.error(err);
        done(null, people);
    });
};

/**
 * Rechercher dans la base de données avec model.find()
 */
const findPeopleByName = (personName, done) => {
    Person.find({ name: personName }, (err, personFound) => {
        if (err) return console.error(err);
        done(null, personFound);
    });
};

/**
 * Rechercher un seul document avec model.findOne()
 */
const findOneByFood = (food, done) => {
    Person.findOne({ favoriteFoods: food }, (err, data) => {
        if (err) return console.error(err);
        done(null, data);
    });
};

/**
 * Rechercher par _id avec model.findById()
 */
const findPersonById = (personId, done) => {
    Person.findById(personId, (err, data) => {
        if (err) return console.error(err);
        done(null, data);
    });
};

/**
 * Mise à jour classique (Find, Edit, puis Save)
 */
const findEditThenSave = (personId, done) => {
    const foodToAdd = "hamburger";
    Person.findById(personId, (err, person) => {
        if (err) return console.error(err);
        
        person.favoriteFoods.push(foodToAdd);
        
        person.save((err, updatedPerson) => {
            if (err) return console.error(err);
            done(null, updatedPerson);
        });
    });
};

/**
 * Mise à jour avec model.findOneAndUpdate()
 */
const findAndUpdate = (personName, done) => {
    const ageToSet = 20;
    Person.findOneAndUpdate(
        { name: personName },
        { age: ageToSet },
        { new: true },
        (err, updatedDoc) => {
            if (err) return console.error(err);
            done(null, updatedDoc);
        }
    );
};

/**
 * Supprimer un document par ID
 */
const removeById = (personId, done) => {
    Person.findByIdAndRemove(personId, (err, removedDoc) => {
        if (err) return console.error(err);
        done(null, removedDoc);
    });
};

/**
 * Supprimer de nombreux documents (tous les "Mary")
 */
const removeManyPeople = (done) => {
    const nameToRemove = "Mary";
    Person.remove({ name: nameToRemove }, (err, response) => {
        if (err) return console.error(err);
        done(null, response);
    });
};

/**
 * Enchaîner les aides de requête (Query Helpers)
 */
const queryChain = (done) => {
    const foodToSearch = "burritos";
    Person.find({ favoriteFoods: foodToSearch })
        .sort({ name: 1 })
        .limit(2)
        .select("-age") // On utilise le signe '-' pour masquer l'âge
        .exec((err, data) => {
            if (err) return console.error(err);
            done(null, data);
        });
};

// Exportation des fonctions pour d'éventuels tests
exports.PersonModel = Person;
exports.createAndSavePerson = createAndSavePerson;
exports.createManyPeople = createManyPeople;
exports.findPeopleByName = findPeopleByName;
exports.findOneByFood = findOneByFood;
exports.findPersonById = findPersonById;
exports.findEditThenSave = findEditThenSave;
exports.findAndUpdate = findAndUpdate;
exports.removeById = removeById;
exports.removeManyPeople = removeManyPeople;
exports.queryChain = queryChain;