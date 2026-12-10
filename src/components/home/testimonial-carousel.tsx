"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Children, type KeyboardEvent, type ReactNode, type TouchEvent, useEffect, useId, useRef, useState } from "react";
import styles from "./testimonial-carousel.module.css";

const pairedReviews = "(min-width: 48rem)";
const initialPosition = { page: 0, columns: 1 };

function pageOffset(track: HTMLUListElement, page: number, columns: number) {
  return (track.children.item(page * columns) as HTMLElement | null)?.offsetLeft ?? 0;
}

function nearestPage(track: HTMLUListElement, columns: number) {
  // The columns and gaps are uniform, so the second page sets the stride.
  const stride = pageOffset(track, 1, columns);
  if (!stride) return 0;
  const lastPage = Math.ceil(track.children.length / columns) - 1;
  return Math.max(0, Math.min(lastPage, Math.round(track.scrollLeft / stride)));
}

export function TestimonialCarousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const trackId = useId();
  const position = useRef(initialPosition);
  const requestedPage = useRef<number | null>(null);
  const [{ page, columns }, setPosition] = useState(initialPosition);
  const pageCount = Math.ceil(Children.count(children) / columns);

  useEffect(() => {
    const list = track.current;
    const breakpoint = window.matchMedia?.(pairedReviews);
    if (!list || !breakpoint) return;

    const columnsForWidth = () => breakpoint.matches ? 2 : 1;

    const syncScroll = () => {
      const { columns, page } = position.current;
      if (columns !== columnsForWidth()) return;

      const visiblePage = nearestPage(list, columns);
      if (requestedPage.current === visiblePage && Math.abs(list.scrollLeft - pageOffset(list, visiblePage, columns)) <= 1) {
        requestedPage.current = null;
      }
      if (visiblePage !== page) {
        position.current = { page: visiblePage, columns };
        setPosition(position.current);
      }
    };

    const syncColumns = () => {
      const columns = columnsForWidth();
      const { page, columns: previousColumns } = position.current;
      const visibleReview = page * previousColumns;
      const nextPage = Math.floor(visibleReview / columns);
      requestedPage.current = null;
      position.current = { page: nextPage, columns };
      setPosition(position.current);
      list.scrollTo({ left: pageOffset(list, nextPage, columns), behavior: "instant" });
    };

    syncColumns();
    list.addEventListener("scroll", syncScroll, { passive: true });
    breakpoint.addEventListener("change", syncColumns);
    return () => {
      list.removeEventListener("scroll", syncScroll);
      breakpoint.removeEventListener("change", syncColumns);
    };
  }, []);

  function showPage(index: number, behavior: ScrollBehavior = "auto") {
    const list = track.current;
    if (!list) return;
    requestedPage.current = index;
    list.scrollTo({ left: pageOffset(list, index, position.current.columns), behavior });
  }

  function advance(direction: -1 | 1) {
    if (pageCount < 2) return;
    const nextPage = (requestedPage.current ?? position.current.page) + direction;
    const wrapped = nextPage < 0 || nextPage >= pageCount;
    showPage((nextPage + pageCount) % pageCount, wrapped ? "instant" : "auto");
  }

  function handleArrowKey(event: KeyboardEvent<HTMLUListElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    advance(event.key === "ArrowLeft" ? -1 : 1);
  }

  function startNativeScroll() {
    requestedPage.current = null;
  }

  function finishTouchScroll(event: TouchEvent<HTMLUListElement>) {
    if (event.touches.length) return;
    const list = event.currentTarget;
    const columns = position.current.columns;
    const targetPage = nearestPage(list, columns);
    if (Math.abs(list.scrollLeft - pageOffset(list, targetPage, columns)) > 1) showPage(targetPage);
  }

  return (
    <div role="group" aria-label="Testimonial carousel">
      <ul
        ref={track}
        id={trackId}
        className={styles.track}
        role="list"
        aria-label="Customer testimonials"
        tabIndex={pageCount > 1 ? 0 : undefined}
        onKeyDown={handleArrowKey}
        onPointerDown={startNativeScroll}
        onTouchEnd={finishTouchScroll}
        onWheel={startNativeScroll}
      >
        {children}
      </ul>
      {pageCount > 1 && (
        <div className={styles.controls} role="group" aria-label="Testimonial pages">
          <Button variant="gallery" className={styles.arrow} aria-label="Previous testimonials" aria-controls={trackId} onClick={() => advance(-1)}>
            <ArrowLeft size={18} aria-hidden="true" focusable="false" />
          </Button>
          <div className={styles.dots}>
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                key={index}
                className={styles.dot}
                type="button"
                aria-label={`Show testimonial page ${index + 1}`}
                aria-controls={trackId}
                aria-current={index === page ? "true" : undefined}
                onClick={() => showPage(index)}
              />
            ))}
          </div>
          <Button variant="gallery" className={styles.arrow} aria-label="Next testimonials" aria-controls={trackId} onClick={() => advance(1)}>
            <ArrowRight size={18} aria-hidden="true" focusable="false" />
          </Button>
          <output className="sr-only">Testimonial page {page + 1} of {pageCount}</output>
        </div>
      )}
    </div>
  );
}
