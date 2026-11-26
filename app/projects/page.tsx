export const metadata = { title: "Projects | Mike Palapar" };

const projects = [
  { id: 1, name: "Project 1", description: "React next.js setup" },
  { id: 2, name: "Project 2", description: "simple page, about, home, projects" },
  { id: 3, name: "Project 3", description: "Projects Adding" },
];

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
      <ul className="mt-4 space-y-4">
        {projects.map((project) => (
          <li key={project.id}>
            <h2 className="text-xl font-semibold">{project.name}</h2>
            <p>{project.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}