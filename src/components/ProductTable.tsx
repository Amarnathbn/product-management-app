import type { Product } from "../types/product";

export const ProductTable = ({
  products,
  onEdit,
}: {
  products: Product[];
  onEdit: (product: Product) => void;
}) => (
  <table>
    <thead>
      <tr>
        <th>Name</th>
        <th>Price</th>
        <th>Category</th>
        <th>Stock</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {products.map((p) => (
        <tr key={p.id}>
          <td>{p.name}</td>
          <td>${p.price}</td>
          <td>{p.category}</td>
          <td>{p.stock}</td>
          <td>
            <button onClick={() => onEdit(p)}>Edit</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);
