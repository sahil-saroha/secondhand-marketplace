import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="p-5 mb-4 bg-light rounded-3 shadow-sm">
        <div className="container py-5 text-center">
          <h1 className="display-4 fw-bold">Welcome to SecondHand Marketplace</h1>
          <p className="lead mb-4">
            Buy and Sell Pre-owned Products Easily, Safely & Affordably.
          </p>
          <Link to="/buy" className="btn btn-primary btn-lg me-3">
            Start Buying
          </Link>
          <Link to="/sell" className="btn btn-outline-success btn-lg">
            Start Selling
          </Link>
        </div>
      </div>

      {/* Featured Products */}
      <div className="my-5">
        <h2 className="text-center mb-4">Featured Products</h2>
        <div className="row">
          {products.slice(0, 3).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="text-center mt-3">
          <Link to="/buy" className="btn btn-outline-primary">
            View All Products
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
