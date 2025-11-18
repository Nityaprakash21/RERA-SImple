export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  tags: string[];
  readingTime: string;
  content: string;
}

// Simple frontmatter parser that works in the browser
const parseFrontmatter = (content: string): { data: any; content: string } => {
  const match = content.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  
  if (!match) {
    return { data: {}, content };
  }

  const frontmatterText = match[1];
  const markdown = match[2];
  
  const data: any = {};
  
  frontmatterText.split('\n').forEach(line => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.substring(0, colonIndex).trim();
      let value = line.substring(colonIndex + 1).trim();
      
      // Remove quotes
      if ((value.startsWith('"') && value.endsWith('"')) || 
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      
      // Parse arrays
      if (value.startsWith('[') && value.endsWith(']')) {
        data[key] = value
          .slice(1, -1)
          .split(',')
          .map(item => item.trim().replace(/^["']|["']$/g, ''));
      } else {
        data[key] = value;
      }
    }
  });
  
  return { data, content: markdown };
};

const blogPosts: Record<string, string> = import.meta.glob('../content/blog/*.md', { as: 'raw', eager: true });

export const getAllPosts = (): BlogPost[] => {
  const posts: BlogPost[] = [];
  
  Object.entries(blogPosts).forEach(([path, content]) => {
    const { data, content: markdown } = parseFrontmatter(content);
    posts.push({
      slug: data.slug,
      title: data.title,
      date: data.date,
      author: data.author,
      excerpt: data.excerpt,
      tags: data.tags || [],
      readingTime: data.readingTime || '5 min read',
      content: markdown,
    });
  });
  
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getPostBySlug = (slug: string): BlogPost | undefined => {
  const allPosts = getAllPosts();
  return allPosts.find(post => post.slug === slug);
};

export const getRecentPosts = (limit: number = 3): BlogPost[] => {
  return getAllPosts().slice(0, limit);
};
