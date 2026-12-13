/** @type {import('next').NextConfig} */
const articles = [
{"slug":"ikigai-finding-purpose-in-life","category":"books","file":"/html/blogs/blog-ikigai-finding-purpose-in-life.html"},
{
  "slug": "databricks-data-engineer-associate-study-plan",
  "category": "tech",
  "file": "/html/blogs/blog-databricks-data-engineer-associate-study-plan.html"
},
  {
    "slug": "ai-in-2026",
    "category": "tech",
    "file": "/html/blogs/blog-ai-in-2026.html"
  },
  {
    "slug": "a-decade-of-moving",
    "category": "personal",
    "file": "/html/blogs/blog-a-decade-of-moving.html"
  },
  {
    "slug": "ai-agents-reshaping-tech",
    "category": "tech",
    "file": "/html/blogs/blog-ai-agents-reshaping-tech.html"
  },
  {
    "slug": "first-trip-home",
    "category": "personal",
    "file": "/html/blogs/blog-first-trip-home.html"
  },
  {
    "slug": "api-vs-mcp",
    "category": "tech",
    "file": "/html/blogs/blog-api-vs-mcp.html"
  },
  {
    "slug": "what-is-happiness",
    "category": "personal",
    "file": "/html/blogs/blog-what-is-happiness.html"
  },
  {
    "slug": "emotional-side-of-engineering",
    "category": "personal",
    "file": "/html/blogs/blog-emotional-side-of-engineering.html"
  },
  {
    "slug": "code-worked-but-wrong",
    "category": "tech",
    "file": "/html/blogs/blog-code-worked-but-wrong.html"
  }
];
const { environments } = require('./public/js/site-environments.js');
const blogHosts = environments.map(e => e.blog);
const portfolioHosts = environments.filter(e => e.name !== 'local').flatMap(e => [e.portfolio, ...e.aliases]);
const pairedEnvironment = hostname => environments.find(e => [e.portfolio, e.blog, ...e.aliases].includes(hostname));
const portfolioPaths = ['/about', '/experience', '/certifications', '/tech-stack', '/contact'];
const host = value => [{ type: 'host', value: value.replaceAll('.', '\\.') }];
const articlePath = article => '/' + article.category + '/' + article.slug;
module.exports = {
  async headers() {
    return [{ source: '/Vishal-Dasari-Resume.pdf', headers: [
      { key: 'Content-Disposition', value: 'attachment; filename="Vishal-Dasari-Resume.pdf"' }
    ] }];
  },
  async redirects() {
    const rules = [{ source: '/resume.pdf', destination: '/Vishal-Dasari-Resume.pdf', permanent: true }];
    for (const hostname of blogHosts) {
      rules.push({ source: '/blog', destination: '/', permanent: true, has: host(hostname) });
      for (const article of articles) {
        for (const source of ['/blog/' + article.slug, '/blog' + articlePath(article)]) {
          rules.push({ source, destination: articlePath(article), permanent: true, has: host(hostname) });
        }
      }
      if (pairedEnvironment(hostname).name !== 'local') {
        for (const source of portfolioPaths) rules.push({ source, destination: 'https://' + pairedEnvironment(hostname).portfolio + source, permanent: false, has: host(hostname) });
      }
    }
    for (const hostname of portfolioHosts) {
      rules.push({ source: '/blog', destination: 'https://' + pairedEnvironment(hostname).blog + '/', permanent: true, has: host(hostname) });
      for (const article of articles) {
        for (const source of ['/blog/' + article.slug, '/blog' + articlePath(article)]) {
          rules.push({ source, destination: 'https://' + pairedEnvironment(hostname).blog + articlePath(article), permanent: true, has: host(hostname) });
        }
      }
    }
    for (const hostname of blogHosts) rules.push({source:'/personal/ikigai-finding-purpose-in-life', destination:'/books/ikigai-finding-purpose-in-life', permanent:true, has:host(hostname)});
    rules.push({source:'/blog/personal/ikigai-finding-purpose-in-life',destination:'/blog/books/ikigai-finding-purpose-in-life',permanent:true});
    // Unassigned preview domains keep their own blog routes.
    return rules.concat(articles.map(article => ({ source: '/blog/' + article.slug, destination: '/blog' + articlePath(article), permanent: true })));
  },
  async rewrites() {
    return { beforeFiles: [
      ...blogHosts.flatMap(hostname => [
        { source: '/', destination: '/html/blog.html', has: host(hostname) },
        ...articles.map(article => ({ source: articlePath(article), destination: article.file, has: host(hostname) }))
      ]),
      ...[
  {
    "source": "/",
    "destination": "/html/home.html"
  },
  {
    "source": "/about",
    "destination": "/html/about.html"
  },
  {
    "source": "/experience",
    "destination": "/html/experience.html"
  },
  {
    "source": "/certifications",
    "destination": "/html/certifications.html"
  },
  {
    "source": "/tech-stack",
    "destination": "/html/tech-stack.html"
  },
  {
    "source": "/contact",
    "destination": "/html/contact.html"
  },
  {
    "source": "/blog",
    "destination": "/html/blog.html"
  },
  {
    "source": "/pdplknrhydus",
    "destination": "/html/admin-posts.html"
  }
],
      ...articles.map(article => ({ source: '/blog' + articlePath(article), destination: article.file }))
    ] };
  }
};
