import flipkart1 from "../assets/flipkart1.webp";
import flipkart2 from "../assets/flipkart2.webp";
import flipkart3 from "../assets/flipkart3.webp";
import flipkart4 from "../assets/flipkart4.webp";

function Product() {
  const shoes = [
    { image: flipkart1, price: 914, off: 51 },
    { image: flipkart2, price: 999, off: 61 },
    { image: flipkart3, price: 1175, off: 58 },
    { image: flipkart4, price: 999, off: 66 }
  ];

  return (
    <div className="products">
      {shoes.map((shoe, index) => (
        <div className="card" key={index}>
          <img src={shoe.image} alt="Campus shoes" />
          <h4>CAMPUS</h4>
          <p>Sports Shoes</p>
          <b>₹{shoe.price}</b>
          <p style={{ color: "green" }}>{shoe.off}% off</p>
        </div>
      ))}
    </div>
  );
}

export default Product;