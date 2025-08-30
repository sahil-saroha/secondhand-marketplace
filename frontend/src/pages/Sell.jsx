import { useState } from "react";

function Sell() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Product Submitted: " + JSON.stringify(formData));
  };

  return (
    <div>
      <h2 className="mb-4">Sell Your Product</h2>
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Product Name</label>
          <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Price</label>
          <input type="number" className="form-control" name="price" value={formData.price} onChange={handleChange} required />
        </div>
        <div className="col-12">
          <label className="form-label">Description</label>
          <textarea className="form-control" name="description" rows="3" value={formData.description} onChange={handleChange}></textarea>
        </div>
        <div className="col-12">
          <label className="form-label">Image URL</label>
          <input type="text" className="form-control" name="image" value={formData.image} onChange={handleChange} />
        </div>
        <div className="col-12">
          <button className="btn btn-success">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default Sell;
