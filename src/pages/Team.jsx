import TeamHero from "../components/team/TeamHero";
import TeamCard from "../components/team/TeamCard";
import team from "../data/team";
import SEO from "../components/seo/SEO";
import { SITE_URL, SITE_NAME } from "../config/site";
import ServiceCTA from "../components/service/ServiceCTA";

function Team() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Our Team | ${SITE_NAME}`,
    url: `${SITE_URL}/team`,
    description: `Meet the ${SITE_NAME} team in Winter Haven, FL.`,
  };

  return (
    <>
      <SEO
        title={structuredData.name}
        description={structuredData.description}
        canonical={structuredData.url}
        structuredData={structuredData}
      />
      <main className="team-page">
        <section className="team-section">
          <div className="team-container">
            <TeamHero />
            {team.map((member, index) => (
              <TeamCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </section>
      </main>
      <ServiceCTA />
    </>
  );
}

export default Team;