// The UI blueprint for an individual business idea.
//CHILD COMPONENT OF PITCHCONTAINER
 function PitchCard({ pitch }) {
    const handleValidateClick = () => {
        alert(`Validating idea: ${pitch.name}`);
        console.log(`Idea "${pitch.name}" validated!`);
        }
  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', margin: '12px', borderRadius: '6px' }}>
      <h3>{pitch.name}</h3>
      <p><strong>Target Market:</strong> {pitch.market}</p>
      <p><strong>Est. Monthly Revenue:</strong> ${pitch.revenue}</p>
      {/* NOTE that the function doesnt have () because if it did the function would run automatically before even being clicked */}
      <button onClick={handleValidateClick}>Validate Idea</button>
    </div>
  );
}
export default PitchCard;