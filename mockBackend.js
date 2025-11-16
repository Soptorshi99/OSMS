/* MOCK BACKEND LAYER: LocalStorage + Async Simulation */

class MockBackend {
  constructor(seed) {
    this.key = "clubmateDB";

    if (!localStorage.getItem(this.key)) {
      console.log("⏳ Seeding mock database...");
      localStorage.setItem(this.key, JSON.stringify(seed));
    }
  }

  get db() {
    return JSON.parse(localStorage.getItem(this.key));
  }

  save(db) {
    localStorage.setItem(this.key, JSON.stringify(db));
  }

  /* Generic GET */
  getAll(entity) {
    return new Promise(resolve => {
      setTimeout(() => resolve(this.db[entity] || []), 300);
    });
  }

  /* GET single record */
  get(entity, id) {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve((this.db[entity] || []).find(item => item.id === id));
      }, 300);
    });
  }

  /* Search */
  filter(entity, predicate) {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve((this.db[entity] || []).filter(predicate));
      }, 300);
    });
  }

  /* CREATE */
  add(entity, record) {
    return new Promise(resolve => {
      const db = this.db;
      db[entity].push(record);
      this.save(db);
      setTimeout(() => resolve(record), 300);
    });
  }

  /* UPDATE */
  update(entity, id, updates) {
    return new Promise(resolve => {
      const db = this.db;
      const index = db[entity].findIndex(i => i.id === id);
      if (index !== -1) {
        db[entity][index] = { ...db[entity][index], ...updates };
        this.save(db);
        setTimeout(() => resolve(db[entity][index]), 300);
      }
    });
  }

  /* DELETE */
  delete(entity, id) {
    return new Promise(resolve => {
      const db = this.db;
      db[entity] = db[entity].filter(i => i.id !== id);
      this.save(db);
      setTimeout(() => resolve(true), 300);
    });
  }

  /* LOGIN */
  login(username, password) {
    return new Promise(resolve => {
      const user = this.db.users.find(u => u.username === username && u.password === password);
      setTimeout(() => resolve(user || null), 500);
    });
  }
}

// Initialize backend
const backend = new MockBackend(seedData);
