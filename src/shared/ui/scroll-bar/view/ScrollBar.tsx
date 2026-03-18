import styles from './ScrollBar.module.scss';
import { TScrollBarProps } from '../types/types';
import { useRef, MouseEvent, useEffect } from 'react';
import classNames from 'classnames';

export const ScrollBar = <T extends string>({
  items,
  selectedKey,
  onSelect,
  classNameButton,
}: TScrollBarProps<T>) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  const handleMouseDown = (e: MouseEvent) => {
    if (!scrollRef.current) return;
    isDown = true;
    startX = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft = scrollRef.current.scrollLeft;
    scrollRef.current.style.cursor = 'grabbing';
  };

  const handleMouseLeaveOrUp = () => {
    isDown = false;
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDown || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (!scrollRef.current) return;
    e.preventDefault();
    scrollRef.current.scrollLeft += e.deltaY * 0.5;
  };

  useEffect(() => {
    const preventPageScroll = (e: WheelEvent) => {
      if (scrollRef.current?.contains(e.target as Node)) {
        e.preventDefault();
      }
    };

    document.body.addEventListener('wheel', preventPageScroll, {
      passive: false,
    });

    return () => {
      document.body.removeEventListener('wheel', preventPageScroll);
    };
  }, []);

  return (
    <div
      ref={scrollRef}
      className={styles.filterButtons}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeaveOrUp}
      onMouseUp={handleMouseLeaveOrUp}
      onMouseMove={handleMouseMove}
      onWheel={handleWheel}
    >
      {items.map(({ key, label }) => (
        <button
          key={key}
          className={classNames(styles.btn, classNameButton, {
            [styles.active]: selectedKey === key,
            [styles.notActive]: selectedKey !== key,
          })}
          onClick={() => onSelect(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};
