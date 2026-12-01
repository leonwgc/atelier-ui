import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { TransitionGroup } from '../../src/entries/transition-group';
import { Transition } from '../../src/entries/transition';

export function ChildrenExample() {
  const [showOrion, setShowOrion] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShowOrion((value) => !value)}>
        Toggle Orion
      </Button>
      <TransitionGroup>
        <Transition key="aurora">Aurora</Transition>
        {showOrion && (
          <Transition key="orion" animation="slide-up">
            Orion
          </Transition>
        )}
      </TransitionGroup>
    </>
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <TransitionGroup className="studio-accent">
        <Transition key="aurora" appear>
          Aurora
        </Transition>
      </TransitionGroup>
    </>
  );
}
