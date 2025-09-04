/**
 * @typedef {{ id: number, name: string }} Genre
 * @typedef {{
 *   keyword?: string,
 *   sort?: boolean
 * }} GenreQueryOptions
 */

export class Service {
  /**
   * @type {Genre[]}
   */
  genres = [
    { id: 1, name: "Electronic" },
    { id: 2, name: "Rock" },
    { id: 3, name: "Classic" },
    { id: 4, name: "Pop" },
    { id: 5, name: "Traditional" },
  ];

  idCounter = 5;

  /**
   * @param {GenreQueryOptions} options
   * @returns {Promise<Genre[]>}
   */
  async queryGenres(options = {}) {
    await new Promise(r => setTimeout(r, 100)); // fake delay emulating slow connection
    const result = structuredClone(this.genres).filter(genre => {
      return 1
        && (options.keyword == null || options.keyword.trim() == "" || genre.name.toLowerCase().includes(options.keyword.trim().toLowerCase()));
    });
    if (options.sort) result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }

  /**
   * @param {number} id
   */
  async getById(id) {
    await new Promise(r => setTimeout(r, 100));
    return structuredClone(this.genres.find(g => g.id == id));
  }

  /**
   * @param {Partial<Genre> & { id: number }} data 
   */
  async update(data) {
    await new Promise(r => setTimeout(r, 100));
    const existing = this.genres.find(g => g.id == data.id);
    if (!existing) throw new Error(`No such genre with ID ${data.id} exists`);
    existing.name = data.name ?? existing.name;
  }

  /**
   * @param {Omit<Genre, "id">}} data 
   * @returns {Promise<Genre>}
   */
  async add(data) {
    await new Promise(r => setTimeout(r, 100));
    const id = ++this.idCounter;
    const result = { ...data, id };
    this.genres.push(result);
    return result;
  }

  /**
   * @param {number} id 
   */
  async delete(id) {
    await new Promise(r => setTimeout(r, 100));
    const index = this.genres.findIndex(g => g.id == id);
    if (index == -1) throw new Error(`No such genre with ID ${id} exists`);
    this.genres.splice(index, 1);
  }
}

export const mockService = new Service();