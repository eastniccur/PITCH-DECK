// The master structural hub that holds the data and maps over the cards.
import PitchCard from './PitchCard';

function PitchContainer(){
    const samplePitches = [
    { id: 1, name: "Automated B2B Invoice Matcher", market: "Nairobi Logistics Hubs", revenue: 1200 },
    { id: 2, name: "WhatsApp Inventory Sync", market: "Local Perfume & Retail Shops", revenue: 450 },
    { id: 3, name: "Supa-Fast AgriTech Escrow", market: "East African Grain Traders", revenue: 3100 }
  ];
  return(
    <main>
      <h2>Active Venture Pitches</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {samplePitches.map((item) => (
          <PitchCard key={item.id} pitch={item} />
        ))}
      </div>
    </main>
  )
}
export default PitchContainer;