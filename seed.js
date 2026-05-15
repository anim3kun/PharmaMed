require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
    {
        name: "Аспирин",
        description: "Обезболивающее и жаропонижающее средство",
        instructions: "Принимать после еды, запивая водой",
        activeIngredient: "Ацетилсалициловая кислота",
        category: "обезболивающие",
        price: 150,
        inStock: true
    },
    {
        name: "Парацетамол",
        description: "Жаропонижающее и обезболивающее",
        instructions: "Не более 4 таблеток в сутки",
        activeIngredient: "Парацетамол",
        category: "обезболивающие",
        price: 120,
        inStock: true
    },
    {
        name: "Амоксициллин",
        description: "Антибиотик широкого спектра",
        instructions: "Принимать по назначению врача",
        activeIngredient: "Амоксициллин",
        category: "антибиотики",
        price: 350,
        inStock: true
    },
    {
        name: "Витамин C",
        description: "Повышает иммунитет",
        instructions: "По 1 таблетке в день",
        activeIngredient: "Аскорбиновая кислота",
        category: "витамины",
        price: 80,
        inStock: true
    }
];

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        await Product.deleteMany();
        await Product.insertMany(products);
        console.log('Тестовые товары добавлены');
        process.exit();
    })
    .catch(err => console.error(err));