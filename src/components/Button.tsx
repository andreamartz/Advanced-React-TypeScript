import { type ComponentPropsWithoutRef } from "react";

// Discriminated union AND also built-in props
type ButtonProps = {
   href?: never;
} & ComponentPropsWithoutRef<'button'>;

type AnchorProps = {
   href?: string; 
} & ComponentPropsWithoutRef<'a'>;

// props is AnchorProps is a 'type predicate'
function isAnchorProps(props: ButtonProps | AnchorProps) : props is AnchorProps {
  return 'href' in props;
}

export default function Button(props: ButtonProps | AnchorProps) {
  if (isAnchorProps(props)) {
    return <a className="button" {...props}></a>
  }
  return <button className="button" {...props}></button>
}