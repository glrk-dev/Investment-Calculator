import { calculateInvestmentResults } from "../util/investment.js";

export default function Result({ value }) {
  const resultData = calculateInvestmentResults(value);

  return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {resultData.map((data, position) => (
          <tr key={position}>
            <td className="center">{data.year}</td>
            <td className="center">{data.valueEndOfYear}</td>
            <td className="center">{data.interest}</td>
            <td className="center">{data.interest}</td>
            <td className="center">{data.annualInvestment}</td>
            
          </tr>
        ))}
      </tbody>
    </table>
  );
}
