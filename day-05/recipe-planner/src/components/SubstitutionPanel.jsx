
function SubstitutionPanel({ substitutions }) {
  return (
    <div className="substitution-panel">
      <h3>Ingredient Substitutions</h3>

      {substitutions.length === 0 ? (
        <p>No substitutions available.</p>
      ) : (
        <ul>
          {substitutions.map((item, index) => (
            <li key={index}>
              <strong>{item.original}</strong>
              {" → "}
              {item.alternative}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SubstitutionPanel;
