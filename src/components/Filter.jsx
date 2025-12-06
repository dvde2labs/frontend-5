function Filter({ value, onChange }) {
  return (
    <div className="filter">
      <span>Показать:</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="all">Все</option>
        <option value="active">Невыполненные</option>
        <option value="done">Выполненные</option>
      </select>
    </div>
  );
}

export default Filter;

