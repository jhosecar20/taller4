


function MyComponent({ title, description, active= false }) {
  return (
    <div className={`tarjeta ${active ? 'activa' : ''}`}>
      <h1>{title}</h1>
      <p>{description}</p>
      {active && (
        <h1><span className="badge">Destacado</span></h1>
      )}
    </div>
  );
}

export default MyComponent;