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

function renderSegmentWithGlossary(text: string, keyPrefix: string): ReactNode {
  if (!text) return null;
  const parts: ReactNode[] = [];
  let end = 0;
  for (const { index, word, entry } of glossaryMatches(text)) {
    const before = text.slice(end, index);
    const after = text.slice(index + word.length);
    const openMatch = word.length <= 14 ? /(\([+–-]?|\[)$/.exec(before) : null;
    const closeMatch = word.length <= 14 ? /^([)\],.;:])/.exec(after) : null;

    if (openMatch || closeMatch) {
      const prefix = openMatch ? openMatch[0] : '';
      const suffix = closeMatch ? closeMatch[0] : '';
      if (prefix) {
        parts.push(before.slice(0, before.length - prefix.length));
      } else {
        parts.push(before);
      }
      parts.push(
        <span key={`${keyPrefix}-${index}`} className="whitespace-nowrap">
          {prefix}
          <GlossaryTerm word={word} entry={entry} />
          {suffix}
        </span>
      );
      end = index + word.length + suffix.length;
    } else {
      parts.push(before, <GlossaryTerm key={`${keyPrefix}-${index}`} word={word} entry={entry} />);
      end = index + word.length;
    }
  }
  return <Fragment>{parts}{text.slice(end)}</Fragment>;
}

export function GlossaryText({ text }: { text: string }) {
  if (!/<br\s*\/?>/i.test(text)) {
    return <Fragment>{renderSegmentWithGlossary(text, 'g')}</Fragment>;
  }
  const segments = text.split(/<br\s*\/?>/gi);
  return (
    <Fragment>
      {segments.map((seg, idx) => (
        <Fragment key={idx}>
          {idx > 0 && <br />}
          {renderSegmentWithGlossary(seg, `g-${idx}`)}
        </Fragment>
      ))}
    </Fragment>
  );
}

// Annotate prose, not headings, control labels, link targets, media embeds, or chart/component internals.
export function withGlossaryTerms(content: ReactNode): ReactNode {
  if (typeof content === 'string') return <GlossaryText text={content} />;
  if (Array.isArray(content)) return Children.map(content, withGlossaryTerms);
  if (!isValidElement<{ children?: ReactNode }>(content) || !content.props.children) return content;
  if (content.type !== Fragment && (typeof content.type !== 'string' ||
    ['a', 'button', 'h1', 'h2', 'h3', 'h4', 'h5', 'iframe', 'label', 'object', 'select', 'source', 'svg', 'textarea', 'th', 'video'].includes(content.type))) return content;
  return cloneElement(content, {}, withGlossaryTerms(content.props.children));
}
