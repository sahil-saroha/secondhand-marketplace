function ProductCard({ product }) {
  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm border-0">
        <img
          src={product.image}
          className="card-img-top"
          alt={product.name}
          style={{ objectFit: "cover", height: "200px" }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text text-muted">{product.description}</p>
          <p className="text-success fw-bold mb-3">₹{product.price}</p>
          <button className="btn btn-primary mt-auto">Buy Now</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
