import { LensExplorer } from './LensExplorer';
import { LifestyleExplorer } from './LifestyleExplorer';
import { PurchaseGuide } from './PurchaseGuide';
export function EducationalModule({ id }: { id: string }) {
  if (id === 'lenses') return <LensExplorer />;
  if (id === 'lifestyle') return <LifestyleExplorer />;
  return <PurchaseGuide />;
}
