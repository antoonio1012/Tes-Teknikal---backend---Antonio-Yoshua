const pool = require('../config/db');


const createPostMerek = async (req, res) =>
{
    const { Name, Deskripsi} = req.body;
    if (!Name || !Deskripsi){
        return res.status(400).json({message : "Nama dan Deskripsi merek tidak boleh kosong"});
    }
    try{
        const query = "insert into Merek (Name, Deskripsi) VALUES ($1, $2) RETURNING *";
        const result = await pool.query(query, [Name, Deskripsi]);
        res.status(201).json({message : "Merek berhasil di buat", data: result.rows[0]});
    }
    catch{
        res.status(500).json({error: 'error.message'});
        
    }
}



module.exports = {createPostMerek};