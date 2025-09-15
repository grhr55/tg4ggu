const express = require('express');
const mongoose = require('mongoose');
const tovar = require('./componets/tovar');
const comanda  = require('./componets/comanda');
const  zauv  = require('./componets/applications');
const compression = require('compression');



const dotenv = require ('dotenv');




const app = express();
const port = 7000;

const cors = require('cors');
app.use(cors());
dotenv.config();
app.use(compression());


mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Главный маршрутизатор сервер успешно подключен');
    })
    .catch(err => {
        console.log('Ошибка подключения к MongoDB:', err);
    });


app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));






// Монтирование маршрутов
app.use('/avto', tovar);
app.use('/team', comanda);
app.use('/applications', zauv );






// Запуск сервера
app.listen(port, () => {
    console.log(`Сервер работает на порту ${port}`);
});
