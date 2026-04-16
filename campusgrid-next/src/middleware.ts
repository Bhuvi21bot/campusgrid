import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  
  if (pathname.startsWith('/api')) {
    const backendUrl = `http://127.0.0.1:5000${pathname}${search}`;
    console.log(`Proxying ${pathname} to ${backendUrl}`);
    
    try {
      // For GET requests, we don't need body/duplex
      const options: RequestInit = {
        method: request.method,
        headers: {
          ...Object.fromEntries(request.headers.entries()),
          host: '127.0.0.1:5000', // Override host header
        },
      };

      if (request.method !== 'GET' && request.method !== 'HEAD') {
        options.body = request.body;
        // @ts-ignore - duplex is needed in some environments
        options.duplex = 'half';
      }

      const response = await fetch(backendUrl, options);
      
      return new NextResponse(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      });
    } catch (err: any) {
      console.error('Middleware Proxy Error:', err);
      return NextResponse.json(
        { error: 'Proxy Connection Failed', message: err.message },
        { status: 504 }
      );
    }
  }
}

export const config = {
  matcher: '/api/:path*',
};
