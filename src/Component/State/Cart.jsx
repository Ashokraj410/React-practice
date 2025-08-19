import React, { useState } from 'react'
import{data} from'./Data';

export default function Cart() {
    const [totalNumberOfProducts,setTotalNumberOfProducts]=useState(data.length);
    const [product,setProduct]=useState(data)

    const handleDelete=(id)=>{
        const updateproducts= product.filter((x) => x.id !== id);
        setProduct(updateproducts)
        setTotalNumberOfProducts(updateproducts.length)
    }

    const handleDeleteAll=()=>{
        setProduct([]);
        setTotalNumberOfProducts(0);
    }
    const handleReset=()=>{
        setProduct(data)
        setTotalNumberOfProducts(data.length)
    }

  return (
    <>
    <div className='Cards'>
        <h1>total number of iteam show :{totalNumberOfProducts}</h1>
        {product.map((product)=>{
            return(
                <div className='card'>
                    <p>{product.name},
                        {product.price}
                    </p>
                    <button className='btn-delete' onClick={()=>{handleDelete(product.id)}}>Delete</button>
                </div>
            )
        })}


        <button onClick={handleDeleteAll}>Delete All</button>
        <button onClick={handleReset}>Reset</button>
    </div>
    </>
  )
}
