import { products } from './data/products';
import Header from './components/Header'
import ProductList from './components/ProductList';
import { useState } from 'react';
import Cart from './components/Cart';

function App() {

    const [cart, setCart] = useState([]);

    function addToCart(product) {
         // A. Look for the product in the cart
         const existing = cart.find(item => item.id === product.id)

         // B. If it's there: a new cart with its quantity + 1
         if (existing){
            setCart(cart.map(item =>
                 item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ));
         }

         // C. If not: a new cart with the product added, quantity 1
         else {
            setCart([...cart, {...product, quantity: 1}]);
         }
    }

    function removeFromCart(id) {
        setCart(cart.filter(item => item.id !== id))
    }

    function addQuantity(id) {
        setCart(cart.map(item =>
            item.id === id ? { ...item, quantity: item.quantity + 1 }: item
        ))
    }

    function reduceQuantity(id){
        setCart(cart.map(item =>
            item.id === id ? { ...item, quantity: item.quantity - 1 }: item
        ))
    }

    const total = cart.reduce(function(sum, item) {
        return sum + item.price * item.quantity;
    }, 0)

    return (
        <main className="max-w-[1200px] mx-auto px-8 py-16 font-sans">
            <Header count={products.length} />
            <ProductList products={products} onAddToCart={addToCart} />
            <Cart cart={cart} onRemove={removeFromCart} onAdd={addQuantity} onReduce={reduceQuantity} total={total}/>
        </main>
    );
}

export default App;