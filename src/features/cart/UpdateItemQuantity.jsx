import React from 'react'

import Button from '../../ui/Button'
import { useDispatch } from 'react-redux'
import { decreaseQuantity, increaseQuantity } from './cartSlice'

const UpdateItemQuantity = ({ pizzaId, currentQuantity }) => {
    const dispatch = useDispatch()
    return (
        <div className='flex gap=1 items-center gap-1 md:gap-3'>
            <Button type="round" onClick={() => dispatch(increaseQuantity(pizzaId))}>+</Button>
            <span className='text-sm font-medium'>{currentQuantity}</span>
            <Button type="round" onClick={() => dispatch(decreaseQuantity(pizzaId))}>-</Button>
        </div>
    )
}

export default UpdateItemQuantity