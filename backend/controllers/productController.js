import {fetchProducts,fetchProduct} from '../model/productModel.js'
export const getAllProducts=async(req,res)=>{
    try{
        const items = await fetchProducts()
        
        res.json({data:items})
    }catch(e){
        res.status(500).json({data:e})
    }
}

export const getProductDetails = async (req,res) => {
    try {
        const item = await fetchProduct();
        res.json({item})
    } catch (e) {
        res.status(500).json({data:e})
        
    }
    
}