const Jokes = ({ statejoke }) => {
  return (
    <>
      <div className="accordion" id="accordionExample">
        {statejoke.map((joke, idx) => (
          <div className="accordion-item" key={joke.id}>
            <h2 className="accordion-header">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${idx}`}
                aria-expanded={idx === 0 ? "true" : "false"}
                aria-controls={`collapse${idx}`}
              >
                Joke No. {joke.id}
              </button>
            </h2>
            <div
              id={`collapse${idx}`}
              className={`accordion-collapse collapse ${
                idx === 0 ? "show" : ""
              }`}
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                <strong>{joke.joke}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Jokes;
