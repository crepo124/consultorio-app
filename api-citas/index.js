const express = require('express');
const cors = require('cors');
const connection = require('./db')

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));



//Para pacientes
app.post('/savePaciente',(req,res)=>{
    const {nombre,email,curp,telefono} = req.body
    const sql = `INSERT INTO pacientes(nombre,email,curp,telefono)
                VALUES(?,?,?,?)`;
    connection.query(sql,[nombre,email,curp,telefono],(err, result)=>{
        if(err){
            return res.status(500).json({mensaje:'error al insertar datos'});
        }
        console.log('Datos registrados de manera correcta');
        res.status(201).json({
            mensaje:"Registro exitoso",
            idGenerado: result.insertId
        });
    });
})

app.post('/paciente',(req,res)=>{
    const data = req.body;
    console.log("Datos recibidos desde angular");
    console.log(data);

    //Todo: procesar la informacion,ej, registrar en la bd
    res.status(200).json({
        message:'Confirmacion recibida',
        reservado: true,
        datos: data
    });
});

app.get('/getAllPacientes',(req,res)=>{
    const sql = `SELECT*FROM pacientes`;
    connection.query(sql,(err, response)=>{
        if (err) {
            return res.status(500).json({mensaje:'Error al consultar la base de datos'});
        }
        res.status(200).json(response);
    });
});

app.get('/getPaciente/:filtro',(req,res)=>{
    const sql = `SELECT*FROM pacientes WHERE id = ? OR nombre LIKE ?`
    const {filtro} = req.params;

    connection.query(sql,[filtro,'%'+filtro+'%'],(err,result)=>{
        if (err) {
            return res.status(500).json({mensaje:'Error al consultar la base de datos'})
        }
        if (result.length ==0) {
            return res.status(200).json({mensaje:'Sin coincidencias'})
        }
        res.status(200).json(result)
    })
});

app.get('/totalPacientes', (req, res) => {
    const sql = "SELECT COUNT(*) AS total FROM pacientes";

    connection.query(sql, (err, result) => {
        if (err) return res.status(500).json({ error: 'Error en consulta' });
        res.json({ total: result[0].total });
    });
});


//Para doctores
app.post('/saveDoctor',(req,res)=>{
    const {nombre,especialidad,email,telefono} = req.body
    const sql = `INSERT INTO doctores(nombre,especialidad,email,telefono)
                VALUES(?,?,?,?)`;
    connection.query(sql,[nombre,especialidad,email,telefono],(err, result)=>{
        if(err){
            return res.status(500).json({mensaje:'error al insertar datos'});
        }
        console.log('Datos registrados de manera correcta');
        res.status(201).json({
            mensaje:"Registro exitoso",
            idGenerado: result.insertId
        });
    });
})

app.post('/doctor',(req,res)=>{
    const data = req.body;
    console.log("Datos recibidos desde angular");
    console.log(data);

    //Todo: procesar la informacion,ej, registrar en la bd
    res.status(200).json({
        message:'Confirmacion recibida',
        reservado: true,
        datos: data
    });
});

app.get('/getAllDoctores',(req,res)=>{
    const sql = `SELECT*FROM doctores`;
    connection.query(sql,(err, response)=>{
        if (err) {
            return res.status(500).json({mensaje:'Error al consultar la base de datos'});
        }
        res.status(200).json(response);
    });
});

app.get('/getDoctor/:filtro',(req,res)=>{
    const sql = `SELECT*FROM doctores WHERE id = ? OR nombre LIKE ?`
    const {filtro} = req.params;

    connection.query(sql,[filtro,'%'+filtro+'%'],(err,result)=>{
        if (err) {
            return res.status(500).json({mensaje:'Error al consultar la base de datos'})
        }
        if (result.length ==0) {
            return res.status(200).json({mensaje:'Sin coincidencias'})
        }
        res.status(200).json(result)
    })
});

app.get('/totalDoctores', (req, res) => {
    const sql = "SELECT COUNT(*) AS total FROM doctores";

    connection.query(sql, (err, result) => {
        if (err) return res.status(500).json({ error: 'Error en consulta' });
        res.json({ total: result[0].total });
    });
});



//Para citas
app.post('/saveCita',(req,res)=>{
    const {paciente_id,doctor_id,fecha} = req.body
    const sql = `INSERT INTO citas(paciente_id,doctor_id,fecha)
                VALUES(?,?,?)`;
    connection.query(sql,[paciente_id,doctor_id,fecha],(err, result)=>{
        if(err){
            return res.status(500).json({mensaje:'error al insertar datos'});
        }
        console.log('Datos registrados de manera correcta');
        res.status(201).json({
            mensaje:"Registro exitoso",
            idGenerado: result.insertId
        });
    });
})

app.post('/cita',(req,res)=>{
    const data = req.body;
    console.log("Datos recibidos desde angular");
    console.log(data);

    //Todo: procesar la informacion,ej, registrar en la bd
    res.status(200).json({
        message:'Confirmacion recibida',
        reservado: true,
        datos: data
    });
});

app.get('/getAllCitas',(req,res)=>{
    const sql = `SELECT*FROM citas`;
    connection.query(sql,(err, response)=>{
        if (err) {
            return res.status(500).json({mensaje:'Error al consultar la base de datos'});
        }
        res.status(200).json(response);
    });
});

app.get('/getCita/:filtro',(req,res)=>{
    const sql = `SELECT*FROM citas WHERE id = ? OR nombre LIKE ?`
    const {filtro} = req.params;

    connection.query(sql,[filtro,'%'+filtro+'%'],(err,result)=>{
        if (err) {
            return res.status(500).json({mensaje:'Error al consultar la base de datos'})
        }
        if (result.length ==0) {
            return res.status(200).json({mensaje:'Sin coincidencias'})
        }
        res.status(200).json(result)
    })
});

app.get('/totalCitas', (req, res) => {
    const sql = "SELECT COUNT(*) AS total FROM citas";

    connection.query(sql, (err, result) => {
        if (err) return res.status(500).json({ error: 'Error en consulta' });
        res.json({ total: result[0].total });
    });
});



app.listen(PORT, ()=>{
    console.log(`Servidor ejecutando en http://localhost:${PORT}`)
});