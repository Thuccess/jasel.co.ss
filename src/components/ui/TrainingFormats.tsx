import { formats } from '@/content/company';
import { Icon, type IconName } from './Icon';

const icons: IconName[] = ['person', 'people', 'book', 'screen', 'chart'];

export function TrainingFormats() {
  return (
    <>
      {formats.map((item, index) => (
        <div className="format-item format-with-icon" key={item.title}>
          <Icon name={icons[index]} />
          <div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </>
  );
}
