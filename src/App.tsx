import { useState } from "react";
import type { Product } from "./types/product";
import { useDebounce } from "./hooks/useDebounce";
import { ProductTable } from "./components/ProductTable";
import { ProductCardGrid } from "./components/ProductCardGrid";
import { SearchBar } from "./components/SearchBar";
import { Pagination } from "./components/Pagination";
import { ProductForm } from "./components/ProductForm";
import "./styles.css";
import { initialProducts } from "./data/initialProducts";

const PAGE_SIZE = 5;

function App() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [view, setView] = useState<"list" | "grid">("list");
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const debouncedSearch = useDebounce(search);
  const [page, setPage] = useState(1);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  const saveProduct = (product: Product) => {
    setProducts((prev) =>
      prev.some((p) => p.id === product.id)
        ? prev.map((p) => (p.id === product.id ? product : p))
        : [...prev, product]
    );
  };

  return (
    <div className="app-container">
      <div className="top-bar">
        <SearchBar value={search} onChange={setSearch} />

        <button onClick={() => setView("list")}>List</button>
        <button onClick={() => setView("grid")}>Grid</button>

        <ProductForm
          initial={editingProduct ?? undefined}
          onSubmit={(product) => {
            saveProduct(product);
            setEditingProduct(null); // reset form after save
          }}
        />

        {view === "list" ? (
          <ProductTable
            products={paginated}
            onEdit={(product) => setEditingProduct(product)}
          />
        ) : (
          <ProductCardGrid
            products={paginated}
            onEdit={(product) => setEditingProduct(product)}
          />
        )}

        <Pagination page={page} total={totalPages} onChange={setPage} />
      </div>
    </div>
  );
}

export default App;
