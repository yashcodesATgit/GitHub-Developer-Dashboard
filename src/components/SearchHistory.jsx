import useSearchStore from "../store/searchStore";

function SearchHistory({
  setUsername,
}) {
  const searches =
    useSearchStore(
      (state) => state.searches
    ) || [];

  if (searches.length === 0)
    return null;

  return (
    <div className="mb-8">

      <h3
        className="
          text-zinc-400
          mb-3
        "
      >
        Recent Searches
      </h3>

      <div className="flex gap-3 flex-wrap">

        {searches.map((item) => (
          <button
            key={item}
            onClick={() =>
              setUsername?.(item)
            }
            className="
              px-4
              py-2
              rounded-full
              bg-zinc-900
              hover:bg-zinc-800
            "
          >
            {item}
          </button>
        ))}

      </div>

    </div>
  );
}

export default SearchHistory;