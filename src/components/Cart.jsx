export default function Cart({ cart, onRemove, onAdd, onReduce, total }) {
    if (cart.length === 0){
        return <p>Your cart is empty</p>
    }

    return (
        <>
            <ul>
                {cart.map(item => (
                    <li key={item.id}>
                        {item.name} x {item.quantity}
                        <button onClick={() => onRemove(item.id)}>Remove</button>
                        <button onClick={() => onAdd(item.id)}>+</button>
                        <button onClick={() => onReduce(item.id)}>-</button>
                    </li>
                ))}
            </ul>
            <p>Total: ${ total.toFixed(2) }</p>
        </>
    )
}