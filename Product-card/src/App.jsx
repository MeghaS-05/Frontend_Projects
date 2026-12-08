import './App.css';
import headphone from './assets/headphone.jpg';
import smartphone from './assets/smartphone.jpg';
import airfryer from './assets/airfryer.jpg';
import machine from './assets/machine.jpg';

function App(){
  const products = [
    {
      id:1,
      name:'Wireless Headphones',
      price: 2499,
      image: headphone,
    },
    {
      id:2,
      name:'Smartphone',
      price: 19999,
      image: smartphone,
    },
    {
      id:3,
      name:'Washing Machine',
      price: 34599,
      image: machine,
    },
    {
      id:4,
      name:'Air Fryer',
      price: 9999,
      image: airfryer,
    },
  ]

  return(
    <div className="container">
      <h1>Product Gallery</h1>
      <div className="product-list">
        {products.map((product)=>(
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h2>{product.name}</h2>
            <p>Price: {product.price}</p>
            <button>Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;