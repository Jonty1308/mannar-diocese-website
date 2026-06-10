import { useMemo, useState } from "react";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import EventDownloads from "../../components/events/EventDownloads";
import EventGrid from "../../components/events/EventGrid";
import EventNotice from "../../components/events/EventNotice";
import EventsFilters from "../../components/events/EventsFilters";
import EventsHero from "../../components/events/EventsHero";
import FeaturedEvent from "../../components/events/FeaturedEvent";
import LiturgicalEvents from "../../components/events/LiturgicalEvents";
import MadhuEventsHighlight from "../../components/events/MadhuEventsHighlight";
import {
  eventCategories,
  eventFilters,
  events,
  importantEventNotices,
  liturgicalEvents,
} from "../../data/events";

function Events() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All Status");

  const featuredEvent = events.find((event) => event.isFeatured);
  const madhuEvents = events.filter((event) => event.isMadhuEvent);

  const filteredEvents = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return [...events]
      .sort((first, second) => new Date(first.date) - new Date(second.date))
      .filter((event) => {
        const searchableText = [
          event.title,
          event.category,
          event.location,
          event.venue,
          event.organizer,
          event.displayDate,
          event.description,
          event.status,
          event.audience.join(" "),
        ]
          .join(" ")
          .toLowerCase();

        const matchesSearch =
          normalizedSearch === "" || searchableText.includes(normalizedSearch);
        const matchesCategory =
          selectedCategory === "All" || event.category === selectedCategory;
        const matchesStatus =
          selectedStatus === "All Status" || event.status === selectedStatus;

        return matchesSearch && matchesCategory && matchesStatus;
      });
  }, [searchTerm, selectedCategory, selectedStatus]);

  const upcomingEvents = filteredEvents.filter(
    (event) => event.status === "Upcoming" || event.status === "Ongoing"
  );
  const pastEvents = filteredEvents.filter((event) => event.status === "Completed");

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <EventsHero />

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-semibold uppercase tracking-wide text-yellow-600">
            Diocese and Parish Life
          </p>
          <h2 className="mt-3 text-3xl font-bold text-blue-950">
            Feasts, Retreats, Pilgrimages, Youth Programs, and More
          </h2>
          <p className="mt-5 max-w-4xl leading-8 text-gray-700">
            The Events page provides information about upcoming and past events
            organized by the Catholic Diocese of Mannar, parishes, ministries,
            schools, and Catholic institutions. Visitors can find details about
            feast celebrations, retreats, youth programs, catechism events,
            pilgrimages, meetings, and social service activities.
          </p>
        </div>
      </section>

      <EventsFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        categories={eventCategories}
        statuses={eventFilters.statuses}
      />

      <FeaturedEvent event={featuredEvent} />
      <EventGrid
        title="Upcoming Events"
        eyebrow="Plan Your Participation"
        events={upcomingEvents}
        emptyMessage="No upcoming events matched your search."
      />
      <MadhuEventsHighlight events={madhuEvents} />
      <LiturgicalEvents items={liturgicalEvents} />
      <EventGrid
        title="Past Events"
        eyebrow="Completed Programs"
        events={pastEvents}
        emptyMessage="No past events matched your search."
      />
      <EventDownloads events={events} />
      <EventNotice notices={importantEventNotices} />

      <Footer />
    </div>
  );
}

export default Events;
