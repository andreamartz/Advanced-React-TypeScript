import { type ElementType } from 'react';

type ContainerProps = {
  as: ElementType; // receives the identifier of the component that the Container component will return
};

export default function Container({as}: ContainerProps) {
  const Component = as;
  return <Component />
}