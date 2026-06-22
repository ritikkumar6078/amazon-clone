function ProductCard(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.title} />

      <h3>{props.title}</h3>

      <p className="price">₹{props.price}</p>

      <button
        className="btn"
        onClick={props.addToCart}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;