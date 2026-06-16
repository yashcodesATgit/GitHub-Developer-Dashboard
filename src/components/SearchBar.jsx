export const SearchBar = ({
  input,
  setInput,
  handleSearch,
}) => {
  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) =>
          setInput(e.target.value)
        }
      placeholder="Search GitHub Username..."
      />

      <button onClick={handleSearch}>
        Search
      </button>
    </div>
  );
};