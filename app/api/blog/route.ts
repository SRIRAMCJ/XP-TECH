import { NextResponse } from 'next/server';
import { xpDataStore } from '@/lib/data';
import { rateLimiter, getClientIp } from '@/lib/rate-limiter';
import { BlogPostSchema } from '@/lib/validators';
import { sanitizeObject, validateAdminAuth } from '@/lib/security';

export async function GET(req: Request) {
  const ip = getClientIp(req);
  const rate = rateLimiter.check(`blog-get-${ip}`, 100);
  if (!rate.success) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category');
  const tag = searchParams.get('tag');

  let posts = xpDataStore.getBlogPosts();

  if (category && category !== 'ALL') {
    posts = posts.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  if (tag) {
    posts = posts.filter((p) => p.tags.some((t) => t.toLowerCase() === tag.toLowerCase()));
  }

  return NextResponse.json({
    posts,
    total: posts.length,
  });
}

export async function POST(req: Request) {
  if (!validateAdminAuth(req)) {
    return NextResponse.json(
      { error: 'Unauthorized. Only XP-Tech editors may publish articles.' },
      { status: 401 }
    );
  }

  const ip = getClientIp(req);
  const rate = rateLimiter.check(`blog-post-${ip}`, 20);
  if (!rate.success) {
    return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
  }

  try {
    const rawBody = await req.json();
    const cleanBody = sanitizeObject(rawBody);
    const parsed = BlogPostSchema.parse(cleanBody);

    const created = xpDataStore.addBlogPost({
      title: parsed.title,
      slug: parsed.slug,
      excerpt: parsed.excerpt,
      content: parsed.content,
      category: parsed.category,
      tags: parsed.tags,
      author: {
        name: 'XP-Tech Editorial',
        role: 'Community Builder',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      },
      readTime: parsed.readTime,
      coverImage: parsed.coverImage,
      isPublished: parsed.isPublished,
    });

    return NextResponse.json(
      { success: true, message: 'Article published successfully', post: created },
      { status: 201 }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Invalid blog post payload';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
