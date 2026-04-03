export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  return Response.json({
    supabaseUrl: supabaseUrl ? "Set (starts with: " + supabaseUrl.substring(0, 20) + "...)" : "Missing",
    supabaseKey: supabaseKey ? "Set (starts with: " + supabaseKey.substring(0, 20) + "...)" : "Missing",
    nodeEnv: process.env.NODE_ENV
  });
}
