import '../../../css/demo/demoItem.css';

export default function DemoItem({ project }) {
  return (
    <a className="demo-item" href={project.url}>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <span>在 GitHub 查看源码 →</span>
    </a>
  );
}
