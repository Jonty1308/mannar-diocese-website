import { useMemo, useState } from "react";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import DeaneryGroups from "../../components/parish/DeaneryGroups";
import FeaturedShrine from "../../components/parish/FeaturedShrine";
import ParishGrid from "../../components/parish/ParishGrid";
import ParishHero from "../../components/parish/ParishHero";
import ParishSearch from "../../components/parish/ParishSearch";
import ParishUpdateNotice from "../../components/parish/ParishUpdateNotice";
import { filterOptions, parishes } from "../../data/parishes";

function Parishes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedArea, setSelectedArea] = useState("All Areas");
  const [selectedDeanery, setSelectedDeanery] = useState("All Deaneries");
  const [selectedType, setSelectedType] = useState("All Types");
  const [selectedMassDay, setSelectedMassDay] = useState("All Mass Days");

  const featuredShrine = parishes.find((parish) => parish.churchType === "Shrine");

  const filteredParishes = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return parishes.filter((parish) => {
      const searchableText = [
        parish.name,
        parish.churchType,
        parish.location,
        parish.address,
        parish.deanery,
        parish.patronSaint,
        parish.parishPriest,
        parish.assistantPriest,
        parish.feastDay,
        parish.description,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        normalizedSearch === "" || searchableText.includes(normalizedSearch);
      const matchesArea =
        selectedArea === "All Areas" || parish.area === selectedArea;
      const matchesDeanery =
        selectedDeanery === "All Deaneries" || parish.deanery === selectedDeanery;
      const matchesType =
        selectedType === "All Types" || parish.churchType === selectedType;
      const matchesMassDay =
        selectedMassDay === "All Mass Days" ||
        parish.massDays.includes(selectedMassDay);

      return (
        matchesSearch &&
        matchesArea &&
        matchesDeanery &&
        matchesType &&
        matchesMassDay
      );
    });
  }, [searchTerm, selectedArea, selectedDeanery, selectedType, selectedMassDay]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <ParishHero />

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-semibold uppercase tracking-wide text-yellow-600">
            Parish Life
          </p>
          <h2 className="mt-3 text-3xl font-bold text-blue-950">
            Worship, Sacraments, and Community Service
          </h2>
          <p className="mt-5 max-w-4xl leading-8 text-gray-700">
            The Catholic Diocese of Mannar is made up of parishes, churches,
            shrines, and mission stations that serve the faithful through
            worship, sacraments, catechism, pastoral care, youth activities, and
            community service. Each parish plays an important role in
            strengthening the spiritual life of the Catholic community and
            supporting the mission of the Church.
          </p>
        </div>
      </section>

      <ParishSearch
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedArea={selectedArea}
        onAreaChange={setSelectedArea}
        selectedDeanery={selectedDeanery}
        onDeaneryChange={setSelectedDeanery}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedMassDay={selectedMassDay}
        onMassDayChange={setSelectedMassDay}
        filterOptions={filterOptions}
      />

      {featuredShrine && <FeaturedShrine shrine={featuredShrine} />}
      <ParishGrid parishes={filteredParishes} />
      <DeaneryGroups parishes={parishes} />
      <ParishUpdateNotice />

      <Footer />
    </div>
  );
}

export default Parishes;
