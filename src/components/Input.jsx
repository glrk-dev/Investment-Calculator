export default function Input({value, onKeyPress}) {
  

  
  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label>Initial Investment</label>
          <input
            type="number"
            value={value.initialInvestment}
            onChange={(e) =>
              onKeyPress("initialInvestment", e.target.value)
            }
            required
          />
        </p>
        <p>
          <label>Annual Investment</label>
          <input
            type="number"
            value={value.annualInvestment}
            onChange={(e) =>
              onKeyPress("annualInvestment", e.target.value)
            }
            required
          />
        </p>
      </div>
      <div className="input-group">
        <p>
          <label>Expected Return</label>
          <input
            type="number"
            value={value.expectedReturn}
            onChange={(e) =>
              onKeyPress("expectedReturn", e.target.value)
            }
            required
          />
        </p>
        <p>
          <label>Duration</label>
          <input
            type="number"
            value={value.duration}
            onChange={(e) =>
              onKeyPress("duration", e.target.value)
            }
            required
          />
        </p>
      </div>
    </section>
  );
}
