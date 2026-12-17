const API_RESEP = 'https://dummyjson.com/recipes';

async function bacaRespons(response, deskripsi) {
  if (!response.ok) {
    throw new Error(`Gagal ${deskripsi} (HTTP ${response.status}).`);
  }

  return response.json();
}

export async function ambilDaftarResep() {
  const response = await fetch(API_RESEP);
  const data = await bacaRespons(response, 'mengambil daftar resep');

  if (!Array.isArray(data.recipes)) {
    throw new Error('Format daftar resep dari server tidak sesuai.');
  }

  return data.recipes;
}

export async function ambilDetailResep(id) {
  const idResep = Number(id);
  if (!Number.isInteger(idResep) || idResep < 1) {
    throw new Error('ID resep tidak valid.');
  }

  const response = await fetch(`${API_RESEP}/${idResep}`);
  const resep = await bacaRespons(response, 'mengambil detail resep');

  if (!resep || resep.id !== idResep) {
    throw new Error('Detail resep tidak ditemukan.');
  }

  return resep;
}

export async function ambilResepDenganTag(tag) {
  const tagResep = String(tag || '').trim();
  if (!tagResep) {
    throw new Error('Tag resep tidak valid.');
  }

  const response = await fetch(`${API_RESEP}/tag/${encodeURIComponent(tagResep)}`);
  const data = await bacaRespons(response, `mengambil resep dengan tag ${tagResep}`);

  if (!Array.isArray(data.recipes)) {
    throw new Error('Format resep berdasarkan tag dari server tidak sesuai.');
  }

  return data.recipes;
}
