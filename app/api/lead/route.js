export async function POST(req) {
  const { message } = await req.json();

  let reply = '';

  if (message.toLowerCase().includes('price')) {
    reply = 'This user is likely a HOT lead 🔥';
  } else {
    reply = 'This user is a COLD lead ❄️';
  }

  return Response.json({ reply });
}