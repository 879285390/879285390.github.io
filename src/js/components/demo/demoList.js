import { projects } from '../../projects';
import DemoItem from './demoItem';
import '../../../css/demo/demoList.css';

export default function DemoList() {
  return (
    <div className="demo-list">
      {projects.map(project => <DemoItem key={project.id} project={project}/>)}
    </div>
  );
}
