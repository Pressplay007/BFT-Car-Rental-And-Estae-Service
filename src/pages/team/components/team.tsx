import member1 from "../../../assets/images/member3f7ef.jpg";
import member2 from "../../../assets/images/WhatsApp-Image-2024-10-10-at-4.14.31-PM-1-e1728577678111.jpeg";
import member3 from "../../../assets/images/Helenaf7ef.jpg";
import member4 from "../../../assets/images/salesf7ef.png";
import member5 from "../../../assets/images/jerry.jpeg";
import member6 from "../../../assets/images/WhatsApp-Image-2024-10-09-at-7.10.33-PM-e1728559972952.jpeg";

interface TeamMember {
  name: string;
  position: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  { name: "Bismark Fiifi Tetteh", position: "Managing Director", image: member1 },
  { name: "Elolo", position: "Accountant / Operations", image: member2 },
  { name: "Helena Opoku", position: "Administrator", image: member3 },
  { name: "Abigail", position: "Sales & Marketing", image: member4 },
  { name: "Jerry", position: "IT Manager", image: member5 },
  { name: "Beatrice", position: "Receptionist", image: member6 },
];

export function OurTeam() {
  return (
    <section className="team-section">
      <div className="site-container">
        <div className="team-intro">
          <h2>The people at BFT</h2>
          <p>Our team handles customer enquiries and the day-to-day work across rentals, operations and estate services.</p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member) => (
            <article className="team-card" key={member.name}>
              <img src={member.image} alt={member.name} />
              <div className="team-card-copy">
                <h3>{member.name}</h3>
                <p>{member.position}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
