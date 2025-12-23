export const Pagination = ({
  page,
  total,
  onChange,
}: {
  page: number;
  total: number;
  onChange: (p: number) => void;
}) => (
  <div>
    <button disabled={page === 1} onClick={() => onChange(page - 1)}>Prev</button>
    <span>{page}</span>
    <button disabled={page === total} onClick={() => onChange(page + 1)}>Next</button>
  </div>
);
