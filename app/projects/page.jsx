import Archive from '../../components/Archive';

export const metadata = { title: 'Project archive', description: 'All projects by Sabbella Vaishnavi, searchable by technology and category.', alternates: { canonical: '/projects' } };

export default function Projects() {
  return (
    <div className="wrap page">
      <p className="eyebrow">Archive</p>
      <h1>All projects</h1>
      <Archive />
    </div>
  );
}
