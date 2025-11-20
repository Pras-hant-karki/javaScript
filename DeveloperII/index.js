import express from 'express'; //ES6 module syntax
import bodyParser from 'body-parser';

const app = express();
const port=3000;

// client -> request server body
app.use(bodyParser.json()); // application/json
app.use(bodyParser.urlencoded({extended: true})); // form-data

const productRouter = express.Router();
productRouter.get('/'(req, res) => {
    res.send('Get all products');
});
productRouter.get('/:id', (req, res)=>{
    const productId = req.params.id;
    res.send('Product: ${productId}');
});

app.get('/',(reg, res)=>{
    res.send('Hello World');
});

app.use('/api/products', productRouter); //mount the router

app.get{
    '/api/data/users/:uid', //path
    (req, res) => { //function/behaviour
        console.log(req.params)
        const uid = req.params.uid;
        console.log(uid)
        res.status(200).send('User: ${uid}')
    }
}

app.listen(
    port,
    () => {
        
    }
)