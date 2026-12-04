import {NextResponse} from 'next/server';

export async function POST(req: Request) {
  const endpoint = process.env.BOOKING_ENDPOINT;
  if (!endpoint) return NextResponse.json({ok: false, configured: false}, {status: 503});

  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ok: false}, {status: 400});
  }

  if (data._gotcha) return NextResponse.json({ok: true});
  delete data._gotcha;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Accept: 'application/json'},
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      console.error('Booking relay failed', res.status, await res.text());
      return NextResponse.json({ok: false}, {status: 502});
    }
  } catch (err) {
    console.error('Booking relay error', err);
    return NextResponse.json({ok: false}, {status: 502});
  }

  return NextResponse.json({ok: true});
}
