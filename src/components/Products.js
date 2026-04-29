import React, {useState, useEffect} from 'react'
import { Button, Card } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import {add} from '../store/cartSlice'
import { getProducts } from '../store/productSlice'

const Products = () => {
    const dispatch = useDispatch();
    const {productList, status} = useSelector((state)=> state.products)
    
    useEffect(()=>{
        dispatch(getProducts())
    }, [])

    const addToCart = (product) => {
        dispatch(add(product));
    }
if(status ==='Loading') {
    return <div>Loading........</div>
}
    return (
        <>
            <h1>Product Dashbord</h1>
            <div className='row'>
                {productList?.map((product)=>{
                return(
                <div className='col-md-3 text-center' style={{marginBottom: '10px'}}>
                    <Card key={product.id} className='h-100'>
                        <div className='text-center'>
                        <Card.Img variant="top" src={product.image} style={{width:'100px', height:'130px'}} />
                        </div>
                        <Card.Body>
                            <Card.Title>{product.title}</Card.Title>
                            <Card.Text>
                            INR. {product.price}
                            </Card.Text>
                        </Card.Body>
                        <Card.Footer style={{backgroundColor:'white'}}>
                            <Button variant="primary" onClick={()=>addToCart(product)}>Add to cart</Button>
                        </Card.Footer>
                    </Card>
                </div>
                )
            })}
            </div>
        </>
  )
}

export default Products