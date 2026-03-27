import { useState, useEffect } from "react";
import axios from "axios";

export default function useProducts(id = null) {
  const [products, setProducts] = useState(id ? null : []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    
    // If an ID is passed, fetch single product. Otherwise, fetch all.
    const url = id 
      ? `https://fakestoreapi.com/products/${id}` 
      : "https://fakestoreapi.com/products";

    axios
      .get(url)
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError(`Failed to load product${id ? "" : "s"}. Please try again.`);
        setLoading(false);
      });
  }, [id]);

  return { products, loading, error };
}
