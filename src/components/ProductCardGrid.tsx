import type { Product } from "../types/product";


export const ProductCardGrid = ({
  products,
  onEdit,
}: {
  products: Product[];
  onEdit: (product: Product) => void;
}) => (
  <div className="grid">
    {products.map((p) => (
      <div className="card" key={p.id}>
        <h3>{p.name}</h3>
        <p>${p.price}</p>
        <p>{p.category}</p>
        <p>Stock: {p.stock}</p>
        <button onClick={() => onEdit(p)}>Edit</button>
      </div>
    ))}
  </div>
);
