import { localServices } from '@/lib/localServices';
import { MetadataRoute } from 'next';
import { SERVICES_DATA, PROJECTS_DATA, TEAM_MEMBERS, BLOG_POSTS } from '@/lib/siteData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://centerpestcontrol.com';


  // Static routes
  const staticRoutes = [
    '',
    '/about-us',
    '/our-team',
    ...TEAM_MEMBERS.map(member => '/our-team/' + member.slug),
    '/services',
    '/areas/sheikh-zayed',
    '/areas/new-cairo',
    ...localServices.map(item => item.path),
    '/pest-identifier',
    '/warranty-verify',
    '/projects',
    '/pricing-plan',
    '/faqs',
    '/blog',
    '/contact-us',
    '/image-gallery',
    '/video-gallery',
    '/testimonials',
    '/privacy-policy',
    '/terms-conditions',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Dynamic service routes
  const serviceRoutes = SERVICES_DATA.map((srv) => ({
    url: `${baseUrl}/services/${srv.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  // Dynamic project routes
  const projectRoutes = PROJECTS_DATA.map((proj) => ({
    url: `${baseUrl}/projects/${proj.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // Dynamic blog routes
  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    images: [new URL(post.image, baseUrl).href],
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...blogRoutes];
}
