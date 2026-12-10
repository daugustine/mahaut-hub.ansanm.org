import { Children, cloneElement, Fragment, isValidElement, useState, type ReactNode } from 'react';
import {
  autoUpdate, flip, FloatingPortal, offset, safePolygon, shift, useClick,
  useDismiss, useFloating, useFocus, useHover, useInteractions, useRole,
} from '@floating-ui/react';
import { glossaryMatches } from '../data/glossary';
import type { GlossaryEntry } from '../data/dossier';

function GlossaryTerm({ word, entry }: { word: string; entry: GlossaryEntry }) {
  const [open, setOpen] = useState(false);
  const { refs, context, floatingStyles } = useFloating({
    open, onOpenChange: setOpen, placement: 'top', whileElementsMounted: autoUpdate,
    middleware: [offset(6), flip(), shift({ padding: 12 })],
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useHover(context, { mouseOnly: true, handleClose: safePolygon() }),
    useFocus(context), useClick(context, { ignoreMouse: true }), useDismiss(context), useRole(context, { role: 'tooltip' }),
  ]);
  return (
    <>
      <button type="button" className="glossary-term" ref={refs.setReference} {...getReferenceProps()}>{word}</button>
      {open && (
        <FloatingPortal>
          <div className="glossary-tip" ref={refs.setFloating} style={floatingStyles} {...getFloatingProps()}>
            <strong>{entry.term}</strong>
            <p>{entry.def}</p>
          </div>
        </FloatingPortal>
      )}
    </>
  );
}

export function GlossaryText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let end = 0;
  for (const { index, word, entry } of glossaryMatches(text)) {
    parts.push(text.slice(end, index), <GlossaryTerm key={index} word={word} entry={entry} />);
    end = index + word.length;
  }
  return <Fragment>{parts}{text.slice(end)}</Fragment>;
}

// Annotate prose, not control labels, link targets, or chart/component internals.
export function withGlossaryTerms(content: ReactNode): ReactNode {
  if (typeof content === 'string') return <GlossaryText text={content} />;
  if (Array.isArray(content)) return Children.map(content, withGlossaryTerms);
  if (!isValidElement<{ children?: ReactNode }>(content) || !content.props.children) return content;
  if (content.type !== Fragment && (typeof content.type !== 'string' ||
    ['a', 'button', 'label', 'select', 'svg', 'textarea'].includes(content.type))) return content;
  return cloneElement(content, {}, withGlossaryTerms(content.props.children));
}
