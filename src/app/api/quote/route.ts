import { NextResponse } from 'next/server';

interface QuoteRequest {
  name: string;
  company: string;
  email: string;
  phone: string;
  employees?: string;
  route?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body: QuoteRequest = await request.json();

    const { name, company, email, phone } = body;

    // Validate required fields
    if (!name || !company || !email || !phone) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos: nombre, empresa, email y teléfono.' },
        { status: 400 }
      );
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'El formato del correo electrónico no es válido.' },
        { status: 400 }
      );
    }

    // Log submission (replace with email service like Resend in production)
    console.log('📋 Nueva solicitud de cotización:', {
      name,
      company,
      email,
      phone,
      employees: body.employees || 'No especificado',
      route: body.route || 'No especificada',
      message: body.message || 'Sin mensaje adicional',
      timestamp: new Date().toISOString(),
    });

    // TODO: Integrate email service (Resend, SendGrid, etc.)
    // await resend.emails.send({
    //   from: 'SALVI Web <noreply@salvi.com.mx>',
    //   to: 'ventas@salvi.com.mx',
    //   subject: `Nueva cotización de ${company} - ${name}`,
    //   text: `...`,
    // });

    return NextResponse.json(
      { message: 'Cotización recibida exitosamente. Te contactaremos en breve.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing quote request:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor. Por favor intenta de nuevo.' },
      { status: 500 }
    );
  }
}
