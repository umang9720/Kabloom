import { useLocation, useParams } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const product = location.state;

  return (
    <div>
      <h1>{product?.name}</h1>
      <img src={product?.image?.[0]?.small_image} alt={product?.name} />
      <p>Price: {product?.price}</p>
    </div>
  );
};
