import React, { act, createContext, useCallback, useContext, useEffect, useReducer } from 'react';
import axios from 'axios';

const CartContext = createContext();

//Reduces handling the cart actions like add, remove, update the quatity and items

const cartReducer = (state, action) =>{
    switch (action.type)
    {
    
     case 'HYDRATE_CART':
        return action.payload

     case 'ADD_ITEM': {
        const {_id, item, quantity} = action.payload;//payload like property name and used to stored the data
        const existingItem = state.find(ci =>ci.id === _id);
        if(existingItem){
            return state.map(ci => ci.id === _id ?{...ci, quantity:ci.quantity+quantity} : ci)
        }
        return [...state, {_id, item, quantity }];
     }

     case 'REMOVE_ITEM':{
        return state.filter(ci => ci.id !== action.payload);
     }
     
     case 'UPDATE_ITEM':{
        const {_id, quantity} = action.payload;
        return state.map(ci => ci._id === _id ? {...ci, quantity} : ci)
     }

     case 'CLEAR_CART':
        return [];

     default: return state;

    }
}



//Initialize cart from localstorage

const initializer = () =>{
    try{
        return JSON.parse(localStorage.getItem('cart') || '[]')
    }
    catch{
        return []
    }
 
}



export const CartProvider= ({children}) => {
    const[cartItems,dispatch] = useReducer(cartReducer, [], initializer);

    //persist cart state to localstorage

    useEffect(()=>{
    localStorage.setItem('cart', JSON.stringify(cartItems));
    },[cartItems]);


    //Hydrate from server api 
     useEffect(()=>{
        const token = localStorage.getItem('authToken')
        axios.get('http://localhost:4000/api/cart',{
            withCredentials:true,
            headers: {Authorization: `Bearer ${token}`}
        })
        .then(res=>
            dispatch({
                type : 'HYDRATE_CART', 
                payload:res.data
            }))
        .catch(err=>
            {if 
                (err.response?.status !== 401) console.error(err)
             })

     })
    
    
    //format total items in power form 

    const formatTotalItems = (num) =>{
       if(num  >= 1000){
        return (num /1000).toFixed(1)+'k'
       }
       return num;
    }  



    //DISPATCHER WRAPPER WITH CALLBACK FOR PERFORMANCE (send the data to your cart reducer)

    //ADD TO CART
    const addToCart = useCallback(async(item, qty) =>{
        const token = localStorage.getItem('authToken')
        const res = await axios.post('http://localhost:4000/api/cart',{itemId: item._id, quantity: qty},{
            withCredentials:true,
            headers:{ Authorization : `Bearer ${token}`}
        })
        dispatch({ type: 'ADD_ITEM', payload: res.data})
    }, [])



   //DELETE CART 
    const removeFromCart = useCallback(async (_id) =>{
        const token = localStorage.getItem('authToken')
        await axios.delete(`http://localhost:4000/api/cart/${_id}`,{
            withCredentials:true,
            headers : { Authorization:`Bearer ${token}` }
        })

      dispatch({ type:'REMOVE_ITEM', payload: _id })
    })


    //UPDATE CART
    const updateQuantity = useCallback(async(_id) =>{
        const token = localStorage.getItem('authToken')
        const res = await axios.put(`http://localhost:4000/api/cart/${_id}`,{
            withCredentials:true,
            headers : { Authorization:`Bearer ${token}` }
        })

        dispatch ({ type:'UPDATE_ITEM', payload: res.data })
    },[])


    //CLEAR CART 
    const clearcart = useCallback(async() => {
        const token = localStorage.getItem('authToken')
        const res = await axios.post('`http://localhost:4000/api/cart/clear',{},{
            withCredentials:true,
            headers:{ Authorization:`Bearer ${token}` }
        })

        dispatch({ type: 'CLEAR_CART' })
    })


    //CART TOTAL 
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmout = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  


 return (
    <CartContext.Provider value={{
     cartItems,
     totalItems : formatTotalItems(totalItems),
     addToCart,
     removeFromCart,
     updateQuantity,
     totalItems,
     totalAmout
    }}>
      {children}
      </CartContext.Provider>
  )
}




export const useCart = () => useContext(CartContext);
