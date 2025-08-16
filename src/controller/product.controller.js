const pool = require('../config/db');
const queries = require('../queries/product.queries');


const createPostProduct = async (req , res) => 
{
    const { Name, Price, Stock, Deskripsi, merek_id} = req.body;
    if(!Name || !Price || !Stock || !Deskripsi)
    {
        return res.status(400).json({message : "Semua Field Tidak Boleh Kosong!!"});
    }
    if(isNaN(Price) || isNaN(Stock))
    {
        return res.status(400).json({message : "Inputan Harus Menggunakan Angka!!!"});
    }
    if(parseInt(Stock) < 0 || parseInt(Price) < 0)
    {
         return res.status(400).json({message : "Inputan Stock dan Price tidak boleh minus"});
    }
    const regex = /^[a-zA-Z0-9\s]+$/;
    if(!regex.test(Name) || !regex.test(Deskripsi))
    {
        return res.status(400).json({message : "Inputan harus menggunakan angka dan huruf namun tidk boleh simbol (Spasi boleh :D)"});
    }
    try
    {
        const result = await pool.query(queries.CREATE_PRODUCT,[Name, Price, Stock, Deskripsi, merek_id || null]);
        res.status(201).json({ message : " Produk Berhasil dibuat!", data:result.rows[0]});
    }
    catch (error)
    {
        console.error('Error!!:', error);
        res.status(500).json({error: 'error.message'});
    }
}

const getProduct = async (req, res) => 
{
    const {limit, sorting = 'asc', orderBy = 'ID' } = req.query;

    if(limit && isNaN(parseInt(limit)))
    {
        return res.status(400).json({message : "limit harus int!!"});
    }
    if(!['asc', 'desc'].includes(sorting.toLowerCase()))
    {
         return res.status(400).json({message : "sorting: asc / desc"});
    }
    const allowedOrderBy = ['id','name','price', 'stock',];
    if(!allowedOrderBy.includes(orderBy))
    {
         return res.status(400).json({message : "kolom untuk order by tidak valid"});
    }

    let queryText = 'SELECT * FROM product where deleted_at is NULL ORDER BY "${order_by}" ${sorting}'; 
    const queryParams =[];
    
    if(limit)
    {
        queryParams.push(parseInt(limit));
        queryText += `LIMIT $1`;
    }
    try
    {
        const result = await pool.query(queryText, queryParams);
        res.status(200).json(result.rows);
    }
    catch(error)
    {
        console.error('Error!!:', error);
        res.status(500).json({error: 'error.message'});
    }   

}

const getProductById = async (req, res) => {
    const id = parseInt(req.params.id);
    try{
        const results = await pool.query(queries.GET_PRODUCT_BY_ID, [id]);
        if(results.rows.length === 0)
        {
            return res.status(500).json({ message : "id tidak ada di database"});   
        }
        res.status(200).json(results.rows[0]);
    }
    catch(error)
    {
    console.error('Error!!:', error);
    res.status(500).json({error: 'error.message'});
    }
}

const updateProduct = async(req, res) => {
    const id = parseInt(req.params.id);
    const { Name,Price, Stock, Deskripsi, merek_id} = req.body;

    try{
        const product = await pool.query(queries.GET_PRODUCT_BY_ID,[id]);
        if(product.rows.length === 0)
        {
            return res.status(500).json({message: "Id tidak ada didalam database "});
            
        }
        const duplicate = await pool.query(queries.CHECK_DUPLICATED_NAME,[Name, id]);
        if(duplicate.rows.length > 0)
        {
            return res.status(500).json({message: "Data Kembar telah di inputkan sebelumnya"});
        }

        const results = await pool.query(queries.UPDATE_PRODUCT, [Name, Price, Stock, Deskripsi, merek_id, id]);
        res.status(200).json({message : "Data berhasil di update", data : results.rows[0]})
    }
    catch (error){
        console.error('Error!!:', error);
    res.status(500).json({error: 'error.message'});
    }
}

const deletedProduct= async(req, res) => {
    const id = parseInt(req.params.id);
    try{
        const product = await pool.query(queries.GET_PRODUCT_BY_ID,[id]);
        if(product.rows.length === 0)
        {
            return res.status(500).json({message: "Data tidak ada di dalam database"});
        }
        await pool.query(queries.SOFT_DELETED,[id]);
        
        res.status(200).json({message : "produk berhasil di hapus"});
    }
    catch (error){
         console.error('Error!!:', error);
    res.status(500).json({error: 'error.message'});
    }
}


module.exports = {createPostProduct,getProduct,getProductById,updateProduct,deletedProduct};