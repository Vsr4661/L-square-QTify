import React, { useEffect, useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Card from "../Card/Card";
import Carousel from "../Carousel/Carousel";
import styles from "./Section.module.css";

/**
 * type="album" (default): grid of cards with a Collapse / Show All toggle.
 * type="song": always a carousel, no toggle, with genre filter tabs
 *              (genres come from fetchFilters).
 */
function Section({ title, fetchData, type = "album", fetchFilters }) {
  const [data, setData] = useState([]);
  const [collapsed, setCollapsed] = useState(false);
  const [filters, setFilters] = useState([{ key: "all", label: "All" }]);
  const [selectedFilter, setSelectedFilter] = useState(0);

  const isSongs = type === "song";

  useEffect(() => {
    let ignore = false;
    fetchData()
      .then((items) => {
        if (!ignore) setData(items);
      })
      .catch((err) => console.error(`Failed to load ${title}:`, err));
    return () => {
      ignore = true;
    };
  }, [fetchData, title]);

  useEffect(() => {
    if (!fetchFilters) return undefined;
    let ignore = false;
    fetchFilters()
      .then((genres) => {
        if (!ignore) setFilters([{ key: "all", label: "All" }, ...genres]);
      })
      .catch((err) => console.error(`Failed to load filters for ${title}:`, err));
    return () => {
      ignore = true;
    };
  }, [fetchFilters, title]);

  const activeKey = filters[selectedFilter]?.key ?? "all";
  const visibleData =
    isSongs && activeKey !== "all"
      ? data.filter((item) => item.genre?.key === activeKey)
      : data;

  const renderCard = (item) => <Card data={item} type={type} />;
  const showCarousel = isSongs || collapsed;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {!isSongs && (
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setCollapsed((c) => !c)}
          >
            {collapsed ? "Show All" : "Collapse"}
          </button>
        )}
      </div>

      {fetchFilters && (
        <Tabs
          value={selectedFilter}
          onChange={(_, value) => setSelectedFilter(value)}
          className={styles.tabs}
          slotProps={{ indicator: { className: styles.indicator } }}
          aria-label={`${title} genres`}
        >
          {filters.map((f) => (
            <Tab key={f.key} label={f.label} className={styles.tab} disableRipple />
          ))}
        </Tabs>
      )}

      {showCarousel ? (
        <Carousel
          key={activeKey}
          data={visibleData}
          renderComponent={renderCard}
        />
      ) : (
        <div className={styles.grid}>
          {visibleData.map((item) => (
            <Card key={item.id} data={item} type={type} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Section;
