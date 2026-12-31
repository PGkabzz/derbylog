// Turns a path from the database, such as "badges/dale-college.png",
// into the full link of the picture in Supabase Storage.
export function storageUrl(path: string) {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;

  return base ? `${base}/storage/v1/object/public/${path}` : null;
}
