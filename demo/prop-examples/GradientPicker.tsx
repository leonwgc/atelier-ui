import { useState } from 'react';
import { ColorPicker, type GradientColor } from '../../src/entries/color-picker';

const { Gradient } = ColorPicker;
const sunset: GradientColor = { angle: 45, stops: [{ color: '#e06948', percent: 0 }, { color: '#7566cb', percent: 100 }] };

export function ValueExample() {
  const [gradient, setGradient] = useState(sunset);
  return <Gradient value={gradient} onChange={setGradient} />;
}

export function DefaultValueExample() {
  return <Gradient defaultValue={sunset} />;
}

export function OnChangeExample() {
  const [gradient, setGradient] = useState(sunset);
  return <>
    <Gradient defaultValue={sunset} onChange={setGradient} />
    <output aria-live="polite">{gradient.angle}° · {gradient.stops.length} color stops</output>
  </>;
}

export function DisabledExample() {
  return <Gradient disabled />;
}

export function LabelExample() {
  return <Gradient label="Banner gradient" />;
}
