function Filter({
  filter,
  setFilter
}) {

  return (

    <div className="filter-buttons">

      <button
        className="secondary"
        onClick={() =>
          setFilter("all")
        }
      >
        Все
      </button>

      <button
        className="secondary"
        onClick={() =>
          setFilter("active")
        }
      >
        Активные
      </button>

      <button
        className="secondary"
        onClick={() =>
          setFilter("completed")
        }
      >
        Выполненные
      </button>

    </div>

  );
}

export default Filter;