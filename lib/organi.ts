import 'server-only';

const DEFAULT_API_BASE_URL = 'https://pepa.dev/api/v1/';
const DEFAULT_BLOG_SLUG = 'josh-codesdevblog';

type Nullable<T> = T | null;

export interface OrganiAuthorSummary {
  name: string;
  slug: string;
  avatarUrl: string | null;
}

export interface OrganiAuthorDetails extends OrganiAuthorSummary {
  bio: string | null;
  socialLinks: {
    x?: string | null;
    website?: string | null;
    linkedin?: string | null;
  } | null;
}

export interface OrganiCategory {
  id?: string;
  name: string;
  slug: string;
  imageUrl?: string | null;
}

export interface OrganiCategoryListItem {
  id: string;
  name: string;
  slug: string;
  featured?: boolean;
  description: string | null;
  imageUrl: string | null;
  counts: { posts: number };
}

export interface OrganiTag {
  id?: string;
  name: string;
  slug: string;
}

export interface OrganiPostListItem {
  id: string;
  title: string;
  slug: string;
  excerpt: Nullable<string>;
  featuredImageUrl: Nullable<string>;
  publishedAt: Nullable<string>;
  readingTimeMins: Nullable<number>;
  author: Nullable<OrganiAuthorSummary>;
  categoryCount: number;
  tagCount: number;
  categories?: OrganiCategory[];
  tags?: OrganiTag[];
}

export interface OrganiPost {
  id: string;
  title: string;
  slug: string;
  excerpt: Nullable<string>;
  featuredImageUrl: Nullable<string>;
  publishedAt: Nullable<string>;
  readingTimeMins: Nullable<number>;
  blog: {
    id: string;
    name: string;
    slug: string;
  };
  author: Nullable<OrganiAuthorDetails>;
  categoryCount: number;
  tagCount: number;
  htmlContent: Nullable<string>;
  seoTitle: Nullable<string>;
  seoDescription: Nullable<string>;
  categories: OrganiCategory[];
  tags: OrganiTag[];
}

export interface PepaPagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

interface PaginatedResponse<T> {
  items: T[];
  pagination?: PepaPagination;
}

interface GetPostsOptions {
  blogSlug?: string;
  page?: number;
  limit?: number;
  categorySlug?: string;
  tagSlug?: string;
  authorSlug?: string;
  search?: string;
}

function getApiKey() {
  const apiKey = process.env.PEPA_API_KEY || process.env.ORGANI_API_KEY;

  if (!apiKey) {
    throw new Error('Missing PEPA_API_KEY or ORGANI_API_KEY environment variable.');
  }

  return apiKey;
}

function getBlogSlug() {
  return process.env.PEPA_BLOG_SLUG || process.env.ORGANI_BLOG_SLUG || DEFAULT_BLOG_SLUG;
}

function createUrl(path: string, query: Record<string, string | number | undefined>) {
  const baseUrl = process.env.PEPA_API_BASE_URL || DEFAULT_API_BASE_URL;
  const url = new URL(path, baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`);

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      url.searchParams.set(key, String(value));
    }
  });

  return url;
}

export class PepaApiError extends Error {
  constructor(public readonly status: number) {
    super(`Pepa request failed with status ${status}.`);
  }
}

async function organiFetch<T>(path: string, query: Record<string, string | number | undefined>) {
  const response = await fetch(createUrl(path, query), {
    headers: {
      'x-api-key': getApiKey()
    },
    next: { revalidate: 300 }
  });

  if (!response.ok) {
    throw new PepaApiError(response.status);
  }

  return (await response.json()) as T;
}

export async function getOrganiPostsPage(options: GetPostsOptions = {}) {
  return organiFetch<PaginatedResponse<OrganiPostListItem>>('posts', {
    blogSlug: options.blogSlug || getBlogSlug(),
    page: options.page,
    limit: options.limit,
    categorySlug: options.categorySlug,
    tagSlug: options.tagSlug,
    authorSlug: options.authorSlug,
    search: options.search
  });
}

export async function getOrganiPosts(options: GetPostsOptions = {}) {
  const response = await getOrganiPostsPage(options);
  return response.items;
}

export async function getOrganiFeaturedPosts(limit = 6) {
  return organiFetch<PaginatedResponse<OrganiPostListItem>>('featured-posts', {
    blogSlug: getBlogSlug(),
    page: 1,
    limit
  });
}

export async function getAllOrganiCategories(featured?: boolean) {
  const categories: OrganiCategoryListItem[] = [];
  let page = 1;

  while (true) {
    const response = await organiFetch<PaginatedResponse<OrganiCategoryListItem>>('categories', {
      blogSlug: getBlogSlug(),
      page,
      limit: 100,
      featured: featured === undefined ? undefined : String(featured)
    });
    categories.push(
      ...response.items.filter(
        (category) => featured === undefined || category.featured === featured
      )
    );

    if (!response.pagination?.hasNextPage) {
      return categories;
    }

    page += 1;
  }
}

export async function getOrganiPost(postSlug: string, blogSlug = getBlogSlug()) {
  return organiFetch<OrganiPost>('post', {
    blogSlug,
    postSlug
  });
}
