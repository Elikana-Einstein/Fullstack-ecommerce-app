import {pool} from '../database/db.js'
export const fetchProducts=async()=>{
    try{
        const [rows]=await pool.query('SELECT name,image,price,category,sub_category FROM items')
        return rows
    }catch(e){
        return {error:'Error fetching products'}
    }
}

export const fetchProduct = async (id) => {
    let connection
        try {
              connection = await pool.getConnection()
            const [rows] = await connection.query('SELECT image,name,description,price FROM items WHERE id = ?',[id])

            const [thumbnails] = await connection.query(`SELECT images FROM thumbnails WHERE item_id =?`,[id])

            return {rows,thumbnails}
        } catch (error) {
        return {error:'Error fetching product'}
            
        }finally{
            connection.release();

        }
}