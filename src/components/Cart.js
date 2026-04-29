import { Button, Card } from 'react-bootstrap'
import { useSelector, useDispatch } from "react-redux"
import {deleteProduct} from '../store/cartSlice'

const Cart = () => {
  const cartData = useSelector((state)=> state.cart.cartData)
  const dispatch = useDispatch()


  const removeFromCart =(id) =>{
      dispatch(deleteProduct(id))
  }

  return (
    <>
    <h1>Cart List</h1>
    <div className='row'>
                {cartData?.map((product)=>{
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
                            <Button variant="danger" onClick={()=>removeFromCart(product.id)}>Remove</Button>
                        </Card.Footer>
                    </Card>
                </div>
                )
            })}
            </div>
    </>
  )
}

export default Cart