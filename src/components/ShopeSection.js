import ProductCard from "./ProductCard";
import products from "../data/products";

function ShopeSection({ addToCart }) {
  return (
    <div className="shop-section">
      {products.map((item) => (
        <ProductCard
          key={item.id}
          title={item.title}
          image={item.image}
          price={item.price}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default ShopeSection;