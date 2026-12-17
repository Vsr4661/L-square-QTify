import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import { fetchGenres, fetchNewAlbums, fetchSongs, fetchTopAlbums } from "./api/api";

jest.mock("./api/api");
jest.mock("swiper/css", () => ({}), { virtual: true });
jest.mock("swiper/modules", () => ({ Navigation: {} }), { virtual: true });
jest.mock(
  "swiper/react",
  () => {
    const swiper = { isBeginning: true, isEnd: false, on() {}, off() {}, slideNext() {}, slidePrev() {} };
    return {
    Swiper: ({ children }) => <div data-testid="carousel">{children}</div>,
    SwiperSlide: ({ children }) => <div>{children}</div>,
    useSwiper: () => swiper,
    };
  },
  { virtual: true }
);

beforeEach(() => {
  fetchSongs.mockResolvedValue([]);
  fetchGenres.mockResolvedValue([]);
});

const song = (id, genre) => ({
  id: `s${id}`,
  title: `Song ${id}`,
  likes: id * 10,
  image: "https://example.com/s.jpg",
  genre: { key: genre, label: genre[0].toUpperCase() + genre.slice(1) },
});

const album = (id) => ({
  id: String(id),
  title: `Album ${id}`,
  follows: id * 100,
  image: "https://example.com/a.jpg",
  slug: `album-${id}`,
  songs: [],
});

test("renders a card per album in each section", async () => {
  fetchTopAlbums.mockResolvedValue([album(1), album(2), album(3)]);
  fetchNewAlbums.mockResolvedValue([album(4), album(5)]);
  render(<App />);

  expect(screen.getByText("Top Albums")).toBeInTheDocument();
  expect(screen.getByText("New Albums")).toBeInTheDocument();
  expect(await screen.findByText("Album 1")).toBeInTheDocument();
  expect(await screen.findByText("Album 5")).toBeInTheDocument();
  expect(screen.getByText("300 Follows")).toBeInTheDocument();
  expect(screen.getAllByText(/Follows$/)).toHaveLength(5);
});

test("albums start as a carousel; Show All expands to a grid and Collapse goes back", async () => {
  fetchTopAlbums.mockResolvedValue([album(1), album(2), album(3)]);
  fetchNewAlbums.mockResolvedValue([album(4)]);
  render(<App />);
  await screen.findByText("Album 3");

  const top = within(screen.getByText("Top Albums").closest("section"));
  const toggle = top.getByRole("button", { name: "Show All" });
  const carousel = top.getByTestId("carousel");
  expect(within(carousel).getAllByText(/^Album \d$/)).toHaveLength(3);
  // at the start: only the right arrow shows
  expect(within(carousel).queryByRole("button", { name: "Previous" })).toBeNull();
  expect(within(carousel).getByRole("button", { name: "Next" })).toBeInTheDocument();

  fireEvent.click(toggle);
  expect(toggle).toHaveTextContent("Collapse");
  expect(top.queryByTestId("carousel")).toBeNull();
  expect(top.getAllByText(/^Album \d$/)).toHaveLength(3);

  fireEvent.click(toggle);
  expect(toggle).toHaveTextContent("Show All");
  expect(top.getByTestId("carousel")).toBeInTheDocument();
});

test("Songs section: genre tabs filter the carousel, Likes chip, no toggle", async () => {
  fetchTopAlbums.mockResolvedValue([]);
  fetchNewAlbums.mockResolvedValue([]);
  fetchSongs.mockResolvedValue([song(1, "rock"), song(2, "jazz"), song(3, "rock")]);
  fetchGenres.mockResolvedValue([
    { key: "rock", label: "Rock" },
    { key: "jazz", label: "Jazz" },
  ]);
  render(<App />);

  const songsSection = (await screen.findByText("Songs")).closest("section");
  const s = within(songsSection);
  await s.findByText("Song 1");

  expect(s.getByRole("tab", { name: "All" })).toHaveAttribute("aria-selected", "true");
  expect(s.getAllByText(/^Song \d$/)).toHaveLength(3);
  expect(s.getByText("10 Likes")).toBeInTheDocument();
  expect(s.queryByText(/Follows/)).toBeNull();
  expect(s.queryByRole("button", { name: /Show All|Collapse/ })).toBeNull();

  fireEvent.click(await s.findByRole("tab", { name: "Rock" }));
  expect(s.getAllByText(/^Song \d$/).map((e) => e.textContent)).toEqual(["Song 1", "Song 3"]);

  fireEvent.click(s.getByRole("tab", { name: "Jazz" }));
  expect(s.getAllByText(/^Song \d$/).map((e) => e.textContent)).toEqual(["Song 2"]);
});
