interface Props {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar = ({ value, onChange }: Props) => (
  <input
    placeholder="Search by product name..."
    value={value}
    onChange={(e) => onChange(e.target.value)}
  />
);
