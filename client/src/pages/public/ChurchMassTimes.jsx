import { Link, useParams } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import MassScheduleGrid from "../../components/mass/MassScheduleGrid";
import PrayerScheduleSection from "../../components/mass/PrayerScheduleSection";
import SpecialScheduleSection from "../../components/mass/SpecialScheduleSection";
import {
  massSchedules,
  prayerSchedules,
  specialSchedules,
} from "../../data/massTimes";
import { createSlug } from "../../utils/slug";

function ChurchMassTimes() {
  const { churchSlug } = useParams();
  const schedules = massSchedules.filter(
    (schedule) => createSlug(schedule.parishName) === churchSlug
  );
  const church = schedules[0];

  if (!church) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-7xl px-6 py-20">
          <p className="font-semibold uppercase tracking-wide text-yellow-600">
            Mass Times
          </p>
          <h1 className="mt-4 text-4xl font-bold text-blue-950">
            Church schedule not found
          </h1>
          <p className="mt-4 text-gray-700">
            The Mass schedule for this church is not available yet.
          </p>
          <Link
            to="/mass-times"
            className="mt-8 inline-flex rounded-lg bg-blue-950 px-6 py-3 font-semibold text-white hover:bg-blue-900 transition"
          >
            Back to Mass Times
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="font-semibold uppercase tracking-wide text-yellow-300">
            Church Mass Schedule
          </p>
          <h1 className="mt-4 text-4xl font-bold md:text-6xl">
            {church.parishName}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            {church.location} | {church.churchType}. View all listed Mass
            times, language details, special notes, and map access for this
            church.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/mass-times"
              className="rounded-lg bg-yellow-400 px-6 py-3 text-center font-semibold text-blue-950 hover:bg-yellow-300 transition"
            >
              Back to All Churches
            </Link>
            <a
              href={church.mapLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white px-6 py-3 text-center font-semibold text-white hover:bg-white hover:text-blue-950 transition"
            >
              Open Map
            </a>
          </div>
        </div>
      </section>

      <MassScheduleGrid schedules={schedules} />
      <SpecialScheduleSection schedules={specialSchedules} />
      <PrayerScheduleSection schedules={prayerSchedules} />

      <Footer />
    </div>
  );
}

export default ChurchMassTimes;
