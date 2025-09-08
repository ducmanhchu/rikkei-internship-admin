import {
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
  #genres: Genre[] = [];
  #idCounter = 0;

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
    this.#genres[index] = { ...entry, id: entry.id };
  }

  async deleteGenre(id: number): Promise<void> {
    await wait();
    const index = this.#genres.findIndex(e => e.id == id);
    if (index == -1) throw new Error(`No such genre with ID ${id}`);
    this.#genres.splice(id, 1);
  }
}
