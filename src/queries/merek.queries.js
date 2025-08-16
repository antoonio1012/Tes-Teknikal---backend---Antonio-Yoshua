const CREATE_MEREK = "insert into merek (Name, deskripsi) values ($1, $2) returning *";
const GET_MEREK_BY_NAME = "select * from merek where Name = $1";


module.exports = {
    CREATE_MEREK,
    GET_MEREK_BY_NAME
};