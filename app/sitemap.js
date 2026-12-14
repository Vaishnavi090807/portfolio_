import { caseStudies } from '../data/projects';
import { site } from '../data/profile';

export default function sitemap() {
  return ['', '/projects', ...caseStudies.map((p) => `/projects/${p.slug}`)].map((path) => ({ url: site.url + path }));
}
