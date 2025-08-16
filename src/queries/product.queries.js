const CREATE_PRODUCT = "insert into product (Name,Price, Stock, Deskripsi, merek_id) values ($1, $2, $3, $4, $5) returning *";
const GET_PRODUCT_BY_ID = "SELECT * FROM product where ID = $1 AND deleted_at IS NULL"
const CHECK_DUPLICATED_NAME = "SELECT ID FROM product where name = $1 and id != $2 and deleted_at is null";
const UPDATE_PRODUCT = "UPDATE product SET name = $1, Price = $2, Stock = $3, Deskripsi =$4, merek_id =$5 where id = $6 RETURNING *";
const SOFT_DELETED = "UPDATE product SET deleted_at = now() where id =$1";

module.exports = {
    CREATE_PRODUCT,
    GET_PRODUCT_BY_ID,
CHECK_DUPLICATED_NAME,
UPDATE_PRODUCT, SOFT_DELETED};