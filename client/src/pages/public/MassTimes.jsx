import { useMemo, useState } from "react";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import ChurchMassGrid from "../../components/mass/ChurchMassGrid";
import MadhuShrineSchedule from "../../components/mass/MadhuShrineSchedule";
import MassHero from "../../components/mass/MassHero";
import MassNotice from "../../components/mass/MassNotice";
import MassSearchFilters from "../../components/mass/MassSearchFilters";
import PrayerScheduleSection from "../../components/mass/PrayerScheduleSection";
import SpecialScheduleSection from "../../components/mass/SpecialScheduleSection";
import {
  massFilterOptions,
  massSchedules,
  prayerSchedules,
  specialSchedules,
} from "../../data/massTimes";

function MassTimes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDay, setSelectedDay] = useState("All Days");
  const [selectedMassType, setSelectedMassType] = useState("All Mass Types");
  const [selectedLanguage, setSelectedLanguage] = useState("All Languages");
  const [selectedArea, setSelectedArea] = useState("All Areas");
  const [selectedTimePeriod, setSelectedTimePeriod] = useState("All Times");

  const featuredMadhuSchedule = massSchedules.find((schedule) => schedule.featured);

  const filteredChurches = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const filteredSchedules = massSchedules.filter((schedule) => {
      const searchableText = [
        schedule.parishName,
        schedule.churchName,
        schedule.location,
        schedule.area,
        schedule.churchType,
        schedule.day,
        schedule.massType,
        schedule.language,
        schedule.priest,
        schedule.notes,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        normalizedSearch === "" || searchableText.includes(normalizedSearch);
      const matchesDay = selectedDay === "All Days" || schedule.day === selectedDay;
      const matchesMassType =
        selectedMassType === "All Mass Types" ||
        schedule.massType === selectedMassType;
      const matchesLanguage =
        selectedLanguage === "All Languages" ||
        schedule.language === selectedLanguage;
      const matchesArea =
        selectedArea === "All Areas" || schedule.area === selectedArea;
      const matchesTimePeriod =
        selectedTimePeriod === "All Times" ||
        schedule.timePeriod === selectedTimePeriod;

      return (
        matchesSearch &&
        matchesDay &&
        matchesMassType &&
        matchesLanguage &&
        matchesArea &&
        matchesTimePeriod
      );
    });

    const churchMap = filteredSchedules.reduce((groups, schedule) => {
      const existingChurch = groups[schedule.parishName] || {
        parishName: schedule.parishName,
        churchName: schedule.churchName,
        location: schedule.location,
        area: schedule.area,
        churchType: schedule.churchType,
        mapLink: schedule.mapLink,
        schedules: [],
      };

      return {
        ...groups,
        [schedule.parishName]: {
          ...existingChurch,
          schedules: [...existingChurch.schedules, schedule],
        },
      };
    }, {});

    return Object.values(churchMap);
  }, [
    searchTerm,
    selectedDay,
    selectedMassType,
    selectedLanguage,
    selectedArea,
    selectedTimePeriod,
  ]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <MassHero />

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-semibold uppercase tracking-wide text-yellow-600">
            Find Holy Mass
          </p>
          <h2 className="mt-3 text-3xl font-bold text-blue-950">
            Daily, Sunday, Feast, and Special Mass Schedules
          </h2>
          <p className="mt-5 max-w-4xl leading-8 text-gray-700">
            The Mass Times page helps parish members, visitors, pilgrims, and
            the faithful find updated Holy Mass schedules across the Catholic
            Diocese of Mannar. Visitors can search by parish, location, day, or
            Mass type to quickly find the most suitable Mass time.
          </p>
        </div>
      </section>

      <MassSearchFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedDay={selectedDay}
        onDayChange={setSelectedDay}
        selectedMassType={selectedMassType}
        onMassTypeChange={setSelectedMassType}
        selectedLanguage={selectedLanguage}
        onLanguageChange={setSelectedLanguage}
        selectedArea={selectedArea}
        onAreaChange={setSelectedArea}
        selectedTimePeriod={selectedTimePeriod}
        onTimePeriodChange={setSelectedTimePeriod}
        filterOptions={massFilterOptions}
      />

      <MadhuShrineSchedule schedule={featuredMadhuSchedule} />
      <ChurchMassGrid churches={filteredChurches} />
      <SpecialScheduleSection schedules={specialSchedules} />
      <PrayerScheduleSection schedules={prayerSchedules} />
      <MassNotice />

      <Footer />
    </div>
  );
}

export default MassTimes;
