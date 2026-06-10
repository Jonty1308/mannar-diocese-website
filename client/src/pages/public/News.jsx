import { useMemo, useState } from "react";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import BishopMessages from "../../components/news/BishopMessages";
import DownloadNotices from "../../components/news/DownloadNotices";
import FeaturedAnnouncement from "../../components/news/FeaturedAnnouncement";
import ImportantNotice from "../../components/news/ImportantNotice";
import NewsArchive from "../../components/news/NewsArchive";
import NewsContactNotice from "../../components/news/NewsContactNotice";
import NewsFilters from "../../components/news/NewsFilters";
import NewsGrid from "../../components/news/NewsGrid";
import NewsHero from "../../components/news/NewsHero";
import ParishAnnouncements from "../../components/news/ParishAnnouncements";
import {
  archiveYears,
  importantNotices,
  newsCategories,
  newsItems,
} from "../../data/news";

function News() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const featuredItem = newsItems.find((item) => item.isFeatured);
  const bishopMessages = newsItems.filter((item) =>
    item.title.toLowerCase().includes("bishop")
  );
  const parishAnnouncements = newsItems.filter(
    (item) => item.parish !== "All Parishes"
  );

  const filteredNews = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return [...newsItems]
      .sort((first, second) => new Date(second.date) - new Date(first.date))
      .filter((item) => {
        const searchableText = [
          item.title,
          item.category,
          item.parish,
          item.area,
          item.author,
          item.source,
          item.displayDate,
          item.shortDescription,
          item.language,
          item.status,
        ]
          .join(" ")
          .toLowerCase();

        const matchesSearch =
          normalizedSearch === "" || searchableText.includes(normalizedSearch);
        const matchesCategory =
          selectedCategory === "All" || item.category === selectedCategory;

        return matchesSearch && matchesCategory;
      });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <NewsHero />

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-semibold uppercase tracking-wide text-yellow-600">
            Official Diocese Updates
          </p>
          <h2 className="mt-3 text-3xl font-bold text-blue-950">
            News, Notices, Messages, and Parish Updates
          </h2>
          <p className="mt-5 max-w-4xl leading-8 text-gray-700">
            The News & Announcements page provides official updates from the
            Catholic Diocese of Mannar. Visitors can read diocesan notices,
            parish announcements, Bishop messages, feast updates, youth
            programs, catechism notices, and other important information related
            to the life and mission of the Diocese.
          </p>
        </div>
      </section>

      <NewsFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={newsCategories}
      />

      <FeaturedAnnouncement item={featuredItem} />
      <ImportantNotice notices={importantNotices} />
      <NewsGrid items={filteredNews} />
      <BishopMessages items={bishopMessages} />
      <ParishAnnouncements items={parishAnnouncements} />
      <DownloadNotices items={newsItems} />
      <NewsArchive years={archiveYears} />
      <NewsContactNotice />

      <Footer />
    </div>
  );
}

export default News;
