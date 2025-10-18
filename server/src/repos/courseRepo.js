import { query } from "../db/pool.js";

const columns = [
  "title",
  "category",
  "excerpt",
  "image",
  "authorName",
  "authorRole",
  "price",
  "rating",
  "reviews"
];

export async function findAll({ search, category } = {}) {
  let sql = "SELECT * FROM courses";
  const where = [];
  const params = {};

  if (search) {
    where.push("(title LIKE :search OR excerpt LIKE :search)");
    params.search = `%${search}%`;
  }
  if (category) {
    where.push("category = :category");
    params.category = category;
  }

  if (where.length) sql += " WHERE " + where.join(" AND ");
  sql += " ORDER BY id DESC";

  return query(sql, params);
}

export async function findById(id) {
  const rows = await query("SELECT * FROM courses WHERE id = :id", { id });
  return rows[0] || null;
}

export async function create(data) {
  const payload = Object.fromEntries(
    Object.entries(data).filter(([k, v]) => columns.includes(k))
  );
  const keys = Object.keys(payload);
  const placeholders = keys.map((k) => `:${k}`).join(", ");

  const sql = `INSERT INTO courses (${keys.join(",")}) VALUES (${placeholders})`;
  const res = await query(sql, payload);
  const insertedId = res.insertId || res.lastInsertId;

  return findById(insertedId);
}

export async function updateById(id, data) {
  const updates = Object.fromEntries(
    Object.entries(data)
      .filter(([k, v]) => columns.includes(k) && v !== undefined)
  );

  if (!Object.keys(updates).length) return findById(id);

  const setClause = Object.keys(updates)
    .map((k) => `${k} = :${k}`)
    .join(", ");

  await query(`UPDATE courses SET ${setClause} WHERE id = :id`, { id, ...updates });
  return findById(id);
}

export async function deleteById(id) {
  const res = await query("DELETE FROM courses WHERE id = :id", { id });
  return res.affectedRows > 0;
}