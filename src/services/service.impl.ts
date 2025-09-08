import {
  Banner,
  BannerInfo,
  BannerQueryOptions,
  BannerQueryResult,
  Genre,
  GenreInfo,
  GenreQueryOptions,
  GenreQueryResult,
  Service,
  SortBy,
} from "./service.js";

async function wait() {
  await new Promise((r) => setTimeout(r, 100));
}

export class ServiceImpl implements Service {
  #banners: Banner[] = [
    {
      id: 1,
      imageUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk",
      title: "Banger songs of the year",
      description: "Check out all the banger songs in 2025, curated by our staffs!",
      destination: "/@admin/playlists/0123456789abcdef"
    },
    {
      id: 2,
      imageUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk",
      title: "blue zenith",
      description: "727 wysi",
      destination: "/@admin/songs/bz"
    }
  ];

  #genres: Genre[] = [
    {
      id: 1,
      name: "Electronic",
      imageUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk"
    }
  ];
  
  #idCounter = 1000;

  async queryBanners(options?: Partial<BannerQueryOptions>): Promise<BannerQueryResult> {
    await wait();
    return { content: [...this.#banners], pageCount: 1 };
  }

  async getBannerById(id: number): Promise<Banner> {
    await wait();
    const banner = this.#banners.find(e => e.id == id);
    if (banner == null) throw new Error(`No such banner with ID ${id}`);
    return banner;
  }

  async updateBanner(entry: Banner): Promise<void> {
    await wait();
    const index = this.#banners.findIndex(e => e.id == entry.id);
    if (index == null) throw new Error(`No such banner with ID ${entry.id}`);
    this.#banners[index] = { ...entry };
  }

  async deleteBanner(id: number): Promise<void> {
    await wait();
    const index = this.#banners.findIndex(e => e.id == id);
    if (index == null) throw new Error(`No such banner with ID ${id}`);
    this.#banners.splice(index, 1);
  }

  async addBanner(info: BannerInfo): Promise<Banner> {
    await wait();
    const id = this.#idCounter++;
    const result: Banner = { ...info, id };
    this.#banners.push(result);
    return result;
  }

  async queryGenres(
    options: Partial<GenreQueryOptions> = {},
  ): Promise<GenreQueryResult> {
    await wait();
  
    const result = this.#genres.filter((genre) => {
      if (options.keyword != null && options.keyword.length > 0 && !genre.name.toLowerCase().includes(options.keyword.toLowerCase())) return false;
      return true;
    });

    switch (options.sort ?? SortBy.None) {
      case SortBy.Name:
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return { content: result, pageCount: 1 };
  }

  async getGenreById(id: number): Promise<Genre> {
    await wait();
    const genre = this.#genres.find(e => e.id == id);
    if (genre == null) throw new Error(`No such genre with ID ${id}`);
    return genre;
  }

  async addGenre(info: GenreInfo): Promise<Genre> {
    await wait();
    const id = this.#idCounter++;
    const result: Genre = { ...info, id };
    this.#genres.push(result);
    return result;
  }

  async updateGenre(entry: Genre): Promise<void> {
    await wait();
    const index = this.#genres.findIndex(e => e.id == entry.id);
    if (index == -1) throw new Error(`No such genre with ID ${entry.id}`);
    this.#genres[index] = { ...entry };
  }

  async deleteGenre(id: number): Promise<void> {
    await wait();
    const index = this.#genres.findIndex(e => e.id == id);
    if (index == -1) throw new Error(`No such genre with ID ${id}`);
    this.#genres.splice(index, 1);
  }
}
